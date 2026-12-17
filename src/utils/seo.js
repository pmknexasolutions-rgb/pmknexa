import { company } from '../content'

const DEFAULT_TITLE = 'PMK Nexa Solutions | Enterprise Business, Vendor Networks & Technology'
const DEFAULT_DESCRIPTION =
  'PMK Nexa Solutions Pvt. Ltd. is a premier technology-driven business services provider, talent ecosystem builder, and event operations agency.'

export function resolveRouteSeo({ page, id, current, offers = [], articles = [], jobs = [] }) {
  if (page === 'unsubscribe') {
    return {
      title: 'Newsletter Preferences | PMK Nexa Solutions',
      description: 'Manage your email subscription preferences for The Nexa Journal by PMK Nexa Solutions.',
      robots: 'noindex, nofollow',
      canonicalHash: '#unsubscribe'
    }
  }

  if (page === 'article') {
    const article = articles.find(entry => entry.slug === id)
    if (article) {
      return {
        title: `${article.title} | The Nexa Journal | PMK Nexa Solutions`,
        description: article.excerpt || DEFAULT_DESCRIPTION,
        robots: 'index, follow',
        canonicalHash: `#article/${article.slug}`
      }
    }
  }

  if (page === 'services') {
    const service = offers.find(entry => entry.id === id)
    if (service) {
      return {
        title: `${service.title} | Services | PMK Nexa Solutions`,
        description: service.shortDescription || DEFAULT_DESCRIPTION,
        robots: 'index, follow',
        canonicalHash: `#services/${service.id}`
      }
    }
    return {
      title: 'Services & Vendor Network | PMK Nexa Solutions',
      description:
        'Explore business development, vendor network solutions, event operations, technical engineering, and digital marketing from PMK Nexa Solutions.',
      robots: 'index, follow',
      canonicalHash: '#services'
    }
  }

  if (page === 'planner') {
    return {
      title: 'Project Planner & ROI Estimator | PMK Nexa Solutions',
      description:
        'Combine PMK Nexa capabilities, choose a project timeline, and estimate coordination savings before requesting a proposal.',
      robots: 'index, follow',
      canonicalHash: '#planner'
    }
  }

  if (page === 'apply') {
    const job = jobs.find(entry => entry.id === id)
    return {
      title: job
        ? `Apply: ${job.title} | Careers | PMK Nexa Solutions`
        : 'Apply | Careers | PMK Nexa Solutions',
      description: job
        ? `${job.programType} role (${job.location}) at PMK Nexa Solutions. Submit your application and résumé directly.`
        : 'Submit a general career or internship application and résumé to PMK Nexa Solutions.',
      robots: 'index, follow',
      canonicalHash: id ? `#apply/${encodeURIComponent(id)}` : '#apply'
    }
  }

  if (page === 'contact') {
    return {
      title: 'Contact Us | PMK Nexa Solutions',
      description: `Reach PMK Nexa Solutions in Visakhapatnam and Rajam or send a project enquiry to ${company.contact.email}.`,
      robots: 'index, follow',
      canonicalHash: '#contact'
    }
  }

  const byCurrent = {
    about: {
      title: 'About Us & Leadership | PMK Nexa Solutions',
      description:
        'Meet Founder & CEO Prasanna Korikana, inspect executive pillars, and explore our Visakhapatnam and Rajam offices.',
      robots: 'index, follow',
      canonicalHash: '#about'
    },
    work: {
      title: 'Our Work & Case Studies | PMK Nexa Solutions',
      description:
        'Explore delivered enterprise engagements across event operations, cloud procurement, digital marketing, and vendor networks.',
      robots: 'index, follow',
      canonicalHash: '#work'
    },
    careers: {
      title: 'Careers & Internships | PMK Nexa Solutions',
      description:
        'Browse full-time roles and internship programs across engineering, event operations, marketing, and vendor networks.',
      robots: 'index, follow',
      canonicalHash: '#careers'
    },
    journal: {
      title: 'The Nexa Journal | Insights | PMK Nexa Solutions',
      description:
        'Field notes from PMK Nexa Solutions on resilient supply chains, event production, cloud engineering, and B2B growth.',
      robots: 'index, follow',
      canonicalHash: '#journal'
    }
  }

  return (
    byCurrent[current] || {
      title: DEFAULT_TITLE,
      description: DEFAULT_DESCRIPTION,
      robots: 'index, follow',
      canonicalHash: '#home'
    }
  )
}

function setMetaTag(attrName, attrValue, content) {
  if (typeof document === 'undefined') return
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attrName, attrValue)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setCanonicalLink(href) {
  if (typeof document === 'undefined') return
  let el = document.head.querySelector('link[rel="canonical"]')
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', 'canonical')
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

export function applySeoMetadata(seo, { siteUrl } = {}) {
  if (typeof document === 'undefined') return
  document.title = seo.title
  setMetaTag('name', 'description', seo.description)
  setMetaTag('name', 'robots', seo.robots || 'index, follow')
  setMetaTag('property', 'og:title', seo.title)
  setMetaTag('property', 'og:description', seo.description)
  setMetaTag('name', 'twitter:title', seo.title)
  setMetaTag('name', 'twitter:description', seo.description)

  const configuredBase = String(
    siteUrl !== undefined ? siteUrl : import.meta.env?.VITE_SITE_URL || ''
  )
    .trim()
    .replace(/\/+$/, '')

  const runtimeBase =
    configuredBase ||
    (typeof window !== 'undefined' && /^https?:$/i.test(window.location.protocol)
      ? `${window.location.origin}${window.location.pathname === '/' ? '' : window.location.pathname}`
      : '')

  if (runtimeBase) {
    const canonicalUrl = `${runtimeBase}/${seo.canonicalHash || '#home'}`.replace(/([^:])\/\/+#/, '$1/#')
    setCanonicalLink(canonicalUrl)
    setMetaTag('property', 'og:url', canonicalUrl)
    if (configuredBase) {
      setMetaTag('property', 'og:image', `${configuredBase}/og-image.png`)
      setMetaTag('name', 'twitter:image', `${configuredBase}/og-image.png`)
    }
  }
}
