import { useState, useEffect } from 'react'
import { routes } from './Ui'
import logo from '../assets/logo.jpg'

export default function Header({ page, onOpenSearch }) {
  const [open, setOpen] = useState(false)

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
    <header className="wrap">
      <a className="logo" href="#home">
        <img
          src={logo}
          alt="PMK Nexa Solutions"
          width="642"
          height="405"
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
          Let's Talk
        </a>
      </div>

      <button
        type="button"
        className="menuToggle"
        aria-controls="links"
        aria-expanded={open}
        aria-label="Menu"
        onClick={() => setOpen(!open)}
      >
        {open ? '×' : '☰'}
      </button>
    </header>
  )
}
