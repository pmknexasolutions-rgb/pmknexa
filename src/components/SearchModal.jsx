import { useState, useMemo, useEffect, useRef } from 'react'
import Modal from './Modal'
import { offers, projects, articles, jobs } from '../content'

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
  const inputRef = useRef(null)

  useEffect(() => {
    if (isOpen) {
      setQuery('')
      requestAnimationFrame(() => inputRef.current?.focus())
    }
  }, [isOpen])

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
          aria-label="Search services, projects, articles, jobs and pages"
          placeholder="Search services, projects, articles, jobs or pages..."
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
        <button type="button" className="modalClose" aria-label="Close search" onClick={onClose}>
          ×
        </button>
      </div>

      <div className="searchResultsList">
        {results.length > 0 ? (
          results.map(item => (
            <a
              key={item.id}
              href={item.hash}
              className="searchResultItem"
              onClick={onClose}
            >
              <div>
                <span className="searchResultMeta">{item.category}</span>
                <strong>{item.title}</strong>
                {item.subtitle && <small>{item.subtitle}</small>}
              </div>
              <span aria-hidden="true">→</span>
            </a>
          ))
        ) : (
          <p style={{ margin: '12px', fontSize: '14px' }}>
            No matches found for &ldquo;{query}&rdquo;.
          </p>
        )}
      </div>

      <div className="searchModalFoot">
        <span>Press Esc to close</span>
        <span>PMK Nexa Solutions</span>
      </div>
    </Modal>
  )
}
