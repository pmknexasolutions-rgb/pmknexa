import { useState, useMemo, useEffect, useRef } from 'react'
import Modal from './Modal'
import { offers, projects, articles, jobs } from '../content'
import { getNextSearchIndex, getSelectedSearchItem } from '../utils/searchNavigation'

const staticPages = [
  { title: 'Home', category: 'Page', hash: '#home', keywords: 'overview landing capabilities' },
  { title: 'About PMK Nexa', category: 'Page', hash: '#about', keywords: 'leadership founder prasanna offices ecosystem' },
  { title: 'Services & Vendor Network', category: 'Page', hash: '#services', keywords: 'capabilities onboarding guarantee' },
  { title: 'Our Work & Case Studies', category: 'Page', hash: '#work', keywords: 'projects portfolio process' },
  { title: 'Careers & Internships', category: 'Page', hash: '#careers', keywords: 'jobs hiring internships ppo' },
  { title: 'The Nexa Journal', category: 'Page', hash: '#journal', keywords: 'articles blog insights' },
  { title: 'Project Planner', category: 'Tool', hash: '#planner', keywords: 'roi calculator brief estimate' },
  { title: 'Contact Us', category: 'Page', hash: '#contact', keywords: 'email phone whatsapp office address' }
]

export default function SearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef(null)
  const optionRefs = useRef([])

  const allItems = useMemo(() => [
    ...offers.map(s => ({
      id: `svc-${s.id}`,
      title: s.title,
      category: 'Service',
      subtitle: s.shortDescription,
      hash: `#services/${s.id}`,
      keywords: (s.capabilities || []).join(' ')
    })),
    ...projects.map(p => ({
      id: `proj-${p.id}`,
      title: p.name,
      category: `Project · ${p.category}`,
      subtitle: `${p.client} · ${p.metrics}`,
      hash: '#work',
      keywords: [p.description, ...(p.deliverables || [])].join(' ')
    })),
    ...articles.map(a => ({
      id: `art-${a.slug}`,
      title: a.title,
      category: `Journal · ${a.category}`,
      subtitle: `${a.author} · ${a.readTime}`,
      hash: `#article/${a.slug}`,
      keywords: [a.excerpt, ...(a.tags || [])].join(' ')
    })),
    ...jobs.map(j => ({
      id: `job-${j.id}`,
      title: j.title,
      category: `Career · ${j.programType}`,
      subtitle: `${j.track} · ${j.location}`,
      hash: `#apply/${j.id}`,
      keywords: [j.description, ...(j.skills || [])].join(' ')
    })),
    ...staticPages.map(p => ({
      id: `page-${p.hash}`,
      title: p.title,
      category: p.category,
      subtitle: p.hash,
      hash: p.hash,
      keywords: p.keywords
    }))
  ], [])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) {
      return allItems.filter(item => item.category === 'Service' || item.category === 'Page').slice(0, 8)
    }
    return allItems
      .filter(item =>
        [item.title, item.category, item.subtitle, item.keywords].join(' ').toLowerCase().includes(q)
      )
      .slice(0, 12)
  }, [query, allItems])

  useEffect(() => {
    if (isOpen) {
      setQuery('')
      setActiveIndex(0)
      requestAnimationFrame(() => inputRef.current?.focus())
    }
  }, [isOpen])

  useEffect(() => {
    setActiveIndex(results.length > 0 ? 0 : -1)
    optionRefs.current = optionRefs.current.slice(0, results.length)
  }, [results.length, query])

  useEffect(() => {
    if (activeIndex >= 0 && optionRefs.current[activeIndex]) {
      optionRefs.current[activeIndex].scrollIntoView({ block: 'nearest' })
    }
  }, [activeIndex])

  function handleInputKeyDown(e) {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      if (results.length === 0) return
      e.preventDefault()
      setActiveIndex(prev => getNextSearchIndex(prev, e.key, results.length))
      return
    }
    if (e.key === 'Enter') {
      const selected = getSelectedSearchItem(results, activeIndex)
      if (!selected) return
      e.preventDefault()
      window.location.hash = selected.hash
      onClose()
    }
  }

  const activeItem = getSelectedSearchItem(results, activeIndex)

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth={640}>
      <div className="searchModalBar">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input
          ref={inputRef}
          type="search"
          className="searchModalInput"
          role="combobox"
          aria-expanded={results.length > 0}
          aria-controls="search-results-listbox"
          aria-activedescendant={activeItem ? `search-opt-${activeItem.id}` : undefined}
          aria-label="Search services, projects, articles, jobs and pages"
          placeholder="Search services, projects, articles, jobs or pages..."
          value={query}
          onChange={e => setQuery(e.target.value)}
          onKeyDown={handleInputKeyDown}
        />
        <button type="button" className="modalClose" aria-label="Close search" onClick={onClose}>
          ×
        </button>
      </div>

      <div
        id="search-results-listbox"
        className="searchResultsList"
        role="listbox"
        aria-label="Search results"
      >
        {results.length > 0 ? (
          results.map((item, idx) => {
            const isSelected = idx === activeIndex
            return (
              <a
                key={item.id}
                id={`search-opt-${item.id}`}
                ref={el => {
                  optionRefs.current[idx] = el
                }}
                role="option"
                aria-selected={isSelected}
                href={item.hash}
                className={isSelected ? 'searchResultItem isSelected' : 'searchResultItem'}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={onClose}
              >
                <div>
                  <span className="searchResultMeta">{item.category}</span>
                  <strong>{item.title}</strong>
                  {item.subtitle && <small>{item.subtitle}</small>}
                </div>
                <span aria-hidden="true">→</span>
              </a>
            )
          })
        ) : (
          <p style={{ margin: '12px', fontSize: '14px' }}>
            No matches found for &ldquo;{query}&rdquo;.
          </p>
        )}
      </div>

      <div className="searchModalFoot">
        <span>↑/↓ to navigate · Enter to open · Esc to close</span>
        <span>PMK Nexa Solutions</span>
      </div>
    </Modal>
  )
}
