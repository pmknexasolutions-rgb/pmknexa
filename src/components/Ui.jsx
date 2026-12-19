import { useEffect, useRef, useState } from 'react'
import { services } from '../services'
import { steps } from '../content'
import team from '../assets/team.webp'

export const routes = {
  home: 'Home',
  about: 'About',
  services: 'Services',
  work: 'Our Work',
  careers: 'Careers',
  journal: 'Journal'
}

export const unique = list => ['All', ...new Set(list)]

export function Intro({ label, title, children, scene, heading: Heading = 'h1', eager = false }) {
  return (
    <section className="intro wrap">
      <div>
        <div className="label">{label}</div>
        <Heading>{title}</Heading>
        {children}
      </div>
      {scene === 'team' ? (
        <img
          className="teamPic"
          src={team}
          alt="Two colleagues planning a project"
          width="780"
          height="780"
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
        />
      ) : (
        <div aria-hidden="true" className={'scene s' + scene} />
      )}
    </section>
  )
}

export function Icon({ index }) {
  const item = services[index] || services[0]
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d={item.path} />
    </svg>
  )
}

function ProcessStageIcon({ index }) {
  if (index === 0) {
    // Understand: discovery compass/scan target
    return (
      <svg className="stageSvg iconUnderstand" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle className="scanRing" cx="11" cy="11" r="7" />
        <circle className="scanCore" cx="11" cy="11" r="2.5" />
        <path d="m20 20-3.8-3.8" />
      </svg>
    )
  }
  if (index === 1) {
    // Connect: multi-node network links
    return (
      <svg className="stageSvg iconConnect" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path className="linkLine" d="M8.5 8.5 15.5 6.5M8.5 15.5 15.5 17.5M6.5 10.5v3" />
        <circle className="netNode n1" cx="6.5" cy="8" r="2.4" />
        <circle className="netNode n2" cx="6.5" cy="16" r="2.4" />
        <circle className="netNode n3" cx="17.5" cy="6" r="2.4" />
        <circle className="netNode n4" cx="17.5" cy="18" r="2.4" />
      </svg>
    )
  }
  if (index === 2) {
    // Coordinate: synchronized workflow orbits
    return (
      <svg className="stageSvg iconCoordinate" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path className="syncArc" d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
        <path className="syncArc" d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
        <path d="M3 3v5h5M21 21v-5h-5" />
        <circle className="syncDot" cx="12" cy="12" r="2" />
      </svg>
    )
  }
  // Deliver: verified milestone badge with stroke-drawn check
  return (
    <svg className="stageSvg iconDeliver" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path className="deliverCheck" d="m8.5 12.5 2.4 2.4 4.8-5.2" />
    </svg>
  )
}

export function Process() {
  const pathRef = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = pathRef.current
    if (!el || inView) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !window.IntersectionObserver) {
      setInView(true)
      return
    }
    const activate = () => {
      setInView(true)
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight * 0.96) {
            activate()
            break
          }
        }
      },
      { threshold: 0.08 }
    )
    const onScroll = () => {
      if (el.getBoundingClientRect().top <= window.innerHeight * 0.96) {
        activate()
      }
    }
    if (el.getBoundingClientRect().top <= window.innerHeight * 0.96) {
      setInView(true)
      return
    }
    observer.observe(el)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [inView])

  return (
    <section className="wrap space processSection">
      <div className="label">Our process</div>
      <h2>How we work</h2>
      <div ref={pathRef} className={'path' + (inView ? ' isInView' : '')}>
        <div className="processRail" aria-hidden="true">
          <div className="processRailFill" />
          <div className="processParticle" />
        </div>
        {steps.map((s, idx) => (
          <div
            className="processStep"
            key={s.title}
            style={{ '--step-index': idx }}
          >
            <div className="processNode" aria-hidden="true">
              <span>{s.step}</span>
            </div>
            {idx < steps.length - 1 && <span className="processVLine" aria-hidden="true" />}
            <div className="processCard">
              <div className="processCardHead">
                <span className="pathStepBadge">Stage {s.step}</span>
                <span className="processIconWrap" aria-hidden="true">
                  <ProcessStageIcon index={idx} />
                </span>
              </div>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Filters({ values, active, change, counts }) {
  return (
    <div className="filters">
      {unique(values).map(x => (
        <button type="button" key={x} aria-pressed={active === x} onClick={() => change(x)}>
          {x}
          {counts && typeof counts[x] === 'number' ? ` (${counts[x]})` : ''}
        </button>
      ))}
    </div>
  )
}

export async function copyToClipboard(text) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      // Fallback below
    }
  }
  try {
    const area = document.createElement('textarea')
    area.value = text
    area.setAttribute('readonly', '')
    area.style.position = 'fixed'
    area.style.opacity = '0'
    document.body.appendChild(area)
    area.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(area)
    return ok
  } catch {
    return false
  }
}
