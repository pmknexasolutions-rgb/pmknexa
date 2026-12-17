import { useState, useEffect } from 'react'
import { usePageMotion } from './Motion'
import { offers, articles, jobs } from './content'
import { resolveRouteSeo, applySeoMetadata } from './utils/seo'
import { parseRouteLocation } from './utils/routing'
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
import Unsubscribe from './pages/Unsubscribe'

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

  const { id, brief, page, unsubscribeToken } = parseRouteLocation(hash, location.search)
  const current =
    ({ article: 'journal', apply: 'careers', planner: 'services', unsubscribe: 'journal' })[page] ||
    page ||
    'home'

  useEffect(() => {
    const seo = resolveRouteSeo({ page, id, current, offers, articles, jobs })
    applySeoMetadata(seo)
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
    contact: <Contact id={id} brief={brief} />,
    unsubscribe: <Unsubscribe token={unsubscribeToken} />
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
