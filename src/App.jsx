import { useState, useEffect } from 'react'
import { usePageMotion } from './Motion'
import { routes } from './components/Ui'
import Header from './components/Header'
import Footer from './components/Footer'
import SearchModal from './components/SearchModal'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Work from './pages/Work'
import Library from './pages/Library'
import Story from './pages/Story'
import Planner from './pages/Planner'
import Contact from './pages/Contact'

function decodeParam(value) {
  if (!value) return ''
  try {
    return decodeURIComponent(value)
  } catch {
    return value
  }
}

export default function App() {
  const [hash, setHash] = useState(location.hash)
  const [searchOpen, setSearchOpen] = useState(false)

  usePageMotion(hash)

  useEffect(() => {
    const sync = () => setHash(location.hash)
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  useEffect(() => {
    function onKeyDown(e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen(prev => !prev)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const [rawRoute = '', rawId = '', ...rawRest] = hash.slice(1).split('/')
  const route = rawRoute.toLowerCase()
  const id = decodeParam(rawId)
  const brief = decodeParam(rawRest.join('/'))

  const page =
    ({
      solutions: 'work',
      'our-work': 'work',
      impact: 'about',
      opportunities: 'careers',
      blogs: 'journal',
      'how-we-work': 'work'
    })[route] || route
  const current = ({ article: 'journal', apply: 'careers', planner: 'services' })[page] || page || 'home'

  useEffect(() => {
    document.title = (routes[current] || 'Contact') + ' | PMK Nexa Solutions'
    const target = page === 'services' && id ? document.querySelector('.catalogue') : null
    window.scrollTo({ top: target ? target.offsetTop - 20 : 0, behavior: 'instant' })
  }, [hash, current, page, id])

  const pages = {
    home: <Home />,
    about: <About />,
    services: <Services id={id} />,
    work: <Work />,
    careers: <Library careers />,
    journal: <Library />,
    article: <Story id={id} />,
    planner: <Planner />,
    apply: <Contact apply id={id} />,
    contact: <Contact id={id} brief={brief} />
  }

  return (
    <div className={current === 'home' ? 'landing' : 'inner'}>
      <Header page={current} onOpenSearch={() => setSearchOpen(true)} />
      <main key={hash}>{pages[page] || <Home />}</main>
      <Footer />
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  )
}
