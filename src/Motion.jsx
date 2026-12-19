import { useEffect, useRef } from 'react'
import { company } from './content'

const REVEAL_GROUPS = [
  {
    type: 'label',
    selector: 'main section:not(.hero) .label, main .intro .label',
    baseDelay: 0,
    staggerStep: 0
  },
  {
    type: 'heading',
    selector: 'main section:not(.hero) h2, main .intro h2, main .catalogue h2, main .story h1, main .story h2',
    baseDelay: 55,
    staggerStep: 0
  },
  {
    type: 'copy',
    selector: 'main section:not(.hero) > p, main .servicesLead, main .intro p, main .split > div > p, main .quoteBox, main .scope > p',
    baseDelay: 110,
    staggerStep: 45
  },
  {
    type: 'image',
    selector: 'main .teamPic, main .scene, main .founderPhoto, main .ecosystemSvg, main .authorRow',
    baseDelay: 90,
    staggerStep: 0
  },
  {
    type: 'feature',
    selector: 'main .planFeature, main .networkMarquee, main .metrics, main .ctaBannerHighlight, main .featuredStory, main .newsletterPanel, main .ecosystemFlow, main .catalogue, .inner .split:not(.contact) > .panel, footer .footerGrid > div',
    baseDelay: 70,
    staggerStep: 75
  },
  {
    type: 'card',
    selector: 'main .cards > a, main .project, main .benefitCard, main .onboardingCard, main .officeCard, main .highlightItem, main .accordionCard, main .ecosystemNode, main .job, main .scopeList li, main .checkRow',
    baseDelay: 40,
    staggerStep: 68
  },
  {
    type: 'cta',
    selector: 'main section:not(.hero) .btn, main section:not(.hero) .btnSecondary, main section:not(.hero) .more, main .planFeatureCta, main .aboutHighlights, main .pillRow',
    baseDelay: 165,
    staggerStep: 50
  }
]

// Content is visible by default if JS, observers, or motion preferences disable reveal.
export function usePageMotion(route) {
  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)')
    if (!window.IntersectionObserver || preference.matches) {
      document.documentElement.classList.remove('motion-ready')
      return
    }

    const root = document.documentElement
    const pendingSet = new Set()
    const siblingCounts = new WeakMap()

    for (const group of REVEAL_GROUPS) {
      const nodes = document.querySelectorAll(group.selector)
      nodes.forEach(el => {
        if (el.closest('.hero') || el.closest('.processSection') || el.dataset.reveal === 'visible') {
          return
        }
        if (el.dataset.motion && el.dataset.motion !== group.type) return

        const parent = el.parentElement || document.body
        const index = siblingCounts.get(parent) || 0
        siblingCounts.set(parent, index + 1)

        const delay = group.baseDelay + Math.min(index, 5) * group.staggerStep
        el.dataset.motion = group.type
        el.style.setProperty('--reveal-delay', `${delay}ms`)

        const rect = el.getBoundingClientRect()
        if (rect.top < window.innerHeight * 0.94) {
          el.dataset.reveal = 'visible'
        } else {
          el.dataset.reveal = 'pending'
          pendingSet.add(el)
        }
      })
    }

    root.classList.add('motion-ready')

    const revealElement = el => {
      if (!el || el.dataset.reveal === 'visible') return
      el.dataset.reveal = 'visible'
      pendingSet.delete(el)
    }

    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight * 0.96) {
            revealElement(entry.target)
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.04, rootMargin: '0px 0px -4% 0px' }
    )

    pendingSet.forEach(el => observer.observe(el))

    // Subtle parallax for selected visual layers only on desktop
    const parallaxTargets = [
      { selector: '.heroStage', range: 18 },
      { selector: '.intro .teamPic, .intro .scene', range: 14 },
      { selector: '.planOrbs', range: 18 }
    ]

    let rafId = 0
    const updateOnScroll = () => {
      rafId = 0
      const vh = window.innerHeight || 900

      // Safety sweep so rapid scrollbar jumps never leave elements unrevealed
      if (pendingSet.size > 0) {
        for (const el of pendingSet) {
          if (el.getBoundingClientRect().top <= vh * 0.98) {
            revealElement(el)
            observer.unobserve(el)
          }
        }
      }

      if (window.innerWidth > 850 && !preference.matches) {
        for (const { selector, range } of parallaxTargets) {
          document.querySelectorAll(selector).forEach(el => {
            const rect = el.getBoundingClientRect()
            if (rect.bottom < -80 || rect.top > vh + 80) return
            const centerOffset = (rect.top + rect.height / 2 - vh / 2) / (vh * 0.85)
            const clamped = Math.max(-1, Math.min(1, centerOffset))
            el.style.setProperty('--parallax-y', `${(clamped * range).toFixed(1)}px`)
          })
        }
      }
    }

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateOnScroll)
    }

    updateOnScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    const onPreferenceChange = () => {
      if (preference.matches) {
        pendingSet.forEach(el => revealElement(el))
        root.classList.remove('motion-ready')
        observer.disconnect()
      }
    }
    preference.addEventListener('change', onPreferenceChange)

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      preference.removeEventListener('change', onPreferenceChange)
      observer.disconnect()
    }
  }, [route])
}

function Counter({ value, suffix, label }) {
  const ref = useRef(null)
  useEffect(() => {
    const node = ref.current
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    if (media.matches || !window.IntersectionObserver) return
    let frame
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        const start = performance.now()
        function tick(now) {
          const t = media.matches ? 1 : Math.max(0, Math.min(1, (now - start) / 900))
          node.textContent =
            (value * (1 - (1 - t) ** 3)).toFixed(Number.isInteger(value) ? 0 : 1) + suffix
          if (t < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      },
      { threshold: 0.2 }
    )
    observer.observe(node)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [value, suffix])
  return (
    <div>
      <b aria-hidden="true" ref={ref}>
        {value}
        {suffix}
      </b>
      <span className="sr">
        {value}
        {suffix}{' '}
      </span>
      {label}
    </div>
  )
}

export function Metrics() {
  return (
    <div className="wrap metrics">
      {company.metrics.map(({ value, suffix, label }) => (
        <Counter key={label} value={value} suffix={suffix} label={label} />
      ))}
    </div>
  )
}
