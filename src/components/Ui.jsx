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

export function Process() {
  return (
    <section className="wrap space">
      <div className="label">Our process</div>
      <h2>How we work</h2>
      <div className="path">
        {steps.map(s => (
          <div key={s.title}>
            <span className="pathStepBadge">Stage {s.step}</span>
            <h3>{s.title}</h3>
            <p>{s.description}</p>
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
