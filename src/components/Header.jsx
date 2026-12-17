import { useState, useEffect } from 'react'
import { routes } from './Ui'
import logo from '../assets/logo.png'

export default function Header({ page, onOpenSearch }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    function closeMenu(event) {
      if (
        event.key === 'Escape' ||
        event.target.closest?.('nav a') ||
        (event.type === 'click' && !event.target.closest?.('header'))
      ) {
        setOpen(false)
      }
    }
    document.addEventListener('keydown', closeMenu)
    document.addEventListener('click', closeMenu)
    return () => {
      document.removeEventListener('keydown', closeMenu)
      document.removeEventListener('click', closeMenu)
    }
  }, [open])

  return (
    <div className={scrolled ? 'siteHeader isScrolled' : 'siteHeader'}>
      <header className="wrap">
        <a className="logo" href="#home">
          <img
            src={logo}
            alt="PMK Nexa Solutions"
            className="logo-img"
            width="1774"
            height="887"
            loading="eager"
            decoding="async"
          />
        </a>

        <nav id="links" className={open ? 'open' : ''}>
          {Object.entries(routes).map(([key, label]) => (
            <a key={key} href={'#' + key} aria-current={page === key ? 'page' : undefined}>
              {label}
            </a>
          ))}
        </nav>

        <div className="headerActions">
          <button
            type="button"
            className="searchTrigger"
            aria-label="Search site (Ctrl+K)"
            title="Search (Ctrl+K)"
            onClick={() => {
              setOpen(false)
              onOpenSearch()
            }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <span className="searchText">Search</span>
            <span className="kbdHint">Ctrl+K</span>
          </button>

          <a className="btn" href="#contact">
            Let&apos;s Talk
          </a>
        </div>

        <button
          type="button"
          className="menuToggle"
          aria-controls="links"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          {open ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </header>
    </div>
  )
}
