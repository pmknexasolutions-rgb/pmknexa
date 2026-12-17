import { useState, useMemo } from 'react'
import { articles, jobs, hiringHighlights, company } from '../content'
import { Intro, Filters, unique, copyToClipboard } from '../components/Ui'
import { subscribeNewsletter } from '../services/api'

function AuthorBadge({ name, role }) {
  const isFounder = name === company.founder
  const initials = (name || 'PMK')
    .split(/\s+/)
    .map(part => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <div className="authorRow">
      {isFounder ? (
        <img
          src={company.founderImage}
          alt={name}
          className="authorAvatar"
          width="1023"
          height="1537"
          loading="lazy"
          decoding="async"
        />
      ) : (
        <span className="authorMonogram" aria-hidden="true">
          {initials}
        </span>
      )}
      <div>
        <strong style={{ fontSize: '13px', display: 'block' }}>{name}</strong>
        {role && <small>{role}</small>}
      </div>
    </div>
  )
}

export default function Library({ careers = false }) {
  const [filter, setFilter] = useState('All')
  const [track, setTrack] = useState('All')
  const [query, setQuery] = useState('')
  const [copiedSlug, setCopiedSlug] = useState(null)
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [newsletterWebsite, setNewsletterWebsite] = useState('')
  const [newsletterSubmitting, setNewsletterSubmitting] = useState(false)
  const [newsletterState, setNewsletterState] = useState(null)

  const items = careers ? jobs : articles
  const field = careers ? 'programType' : 'category'

  const counts = useMemo(() => {
    const map = { All: items.length }
    for (const item of items) {
      const key = item[field]
      map[key] = (map[key] || 0) + 1
    }
    return map
  }, [items, field])

  const results = items.filter(
    x =>
      (track === 'All' || x.track === track) &&
      (filter === 'All' || filter === x[field]) &&
      [x.title, x.location, x.skills, x.tags, x.track, x.excerpt, x[field]]
        .join(' ')
        .toLowerCase()
        .includes(query.trim().toLowerCase())
  )

  const featuredArticle = !careers ? articles.find(a => a.featured) || articles[0] : null
  const showSpotlight = !careers && filter === 'All' && !query.trim() && featuredArticle
  const gridResults = showSpotlight ? results.filter(a => a.slug !== featuredArticle.slug) : results

  async function handleShare(slug) {
    const base = window.location.href.split('#')[0]
    const url = `${base}#article/${slug}`
    const ok = await copyToClipboard(url)
    setCopiedSlug(ok ? slug : null)
    if (ok) {
      setTimeout(() => setCopiedSlug(prev => (prev === slug ? null : prev)), 2000)
    }
  }

  async function handleNewsletterSubmit(e) {
    e.preventDefault()
    if (newsletterSubmitting) return

    const email = newsletterEmail.trim()
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setNewsletterState({
        tone: 'errorNote',
        message: 'Please enter a valid email address.'
      })
      return
    }

    setNewsletterSubmitting(true)
    setNewsletterState(null)

    try {
      const res = await subscribeNewsletter({
        email,
        source: 'journal',
        website: newsletterWebsite
      })

      if (res.status === 'already_subscribed') {
        setNewsletterState({
          tone: 'feedbackNote',
          message: res.message || 'This email address is already subscribed to Nexa Journal updates.'
        })
      } else if (res.emailNotificationStatus === 'failed') {
        setNewsletterState({
          tone: 'warningNote',
          message:
            res.message ||
            'Subscribed to Nexa Journal updates, though confirmation email delivery could not be completed.'
        })
      } else {
        setNewsletterState({
          tone: 'successNote',
          message: res.message || 'Subscribed to Nexa Journal updates.'
        })
      }

      setNewsletterEmail('')
    } catch (err) {
      const subject = 'Subscribe to the Nexa Journal'
      const body = `Please add ${email} to Nexa Journal updates.`
      const mailto = `mailto:${company.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      setNewsletterState({
        tone: 'errorNote',
        message: err.message || 'Unable to subscribe right now. Please try again.',
        mailto: err.isNetworkError || err.isConfigError || err.status >= 500 ? mailto : ''
      })
    } finally {
      setNewsletterSubmitting(false)
    }
  }

  return (
    <>
      {careers ? (
        <Intro
          label="Careers"
          title={
            <>
              Find your <em>next role.</em>
            </>
          }
          scene={2}
        >
          <p>
            Work on client projects across web, mobile, events, marketing and vendor partnerships.
            Compare full-time positions and internships below.
          </p>
          <a className="btn" href="#apply/general">
            Share your résumé
          </a>
          <div className="highlightGrid">
            {hiringHighlights.map(item => (
              <div className="highlightItem" key={item.label}>
                <small>{item.label}</small>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>
        </Intro>
      ) : (
        <Intro
          label="The Nexa Journal"
          title={
            <>
              Ideas from <em>the field.</em>
            </>
          }
          scene={0}
        >
          <p>
            Practical notes from our teams on finding suppliers, running events and building digital
            products.
          </p>
          <a className="btn" href={'#article/' + articles[0].slug}>
            Read the featured story
          </a>
        </Intro>
      )}

      <section className="wrap space">
        <h2>{careers ? 'Opportunities' : 'Articles'}</h2>

        <div className="searchToolbar">
          <div className="searchRow">
            <input
              className="search"
              type="search"
              aria-label="Search"
              placeholder={careers ? 'Search by role, skill or location' : 'Search articles'}
              value={query}
              onChange={e => setQuery(e.target.value)}
            />
            {careers && (
              <select aria-label="Career track" value={track} onChange={e => setTrack(e.target.value)}>
                {unique(jobs.map(job => job.track)).map(t => (
                  <option key={t} value={t}>
                    {t === 'All' ? 'All career tracks' : t}
                  </option>
                ))}
              </select>
            )}
          </div>

          <Filters
            values={items.map(x => x[field])}
            active={filter}
            change={setFilter}
            counts={counts}
          />
        </div>

        {showSpotlight && (
          <article className="panel featuredStory">
            <div className="storyCardHead">
              <div className="label">Featured editorial</div>
              <button
                type="button"
                className="shareBtn"
                onClick={() => handleShare(featuredArticle.slug)}
              >
                {copiedSlug === featuredArticle.slug ? 'Link copied' : 'Share link'}
              </button>
            </div>
            <h3>
              <a href={'#article/' + featuredArticle.slug}>{featuredArticle.title}</a>
            </h3>
            <small>
              {featuredArticle.category} · {featuredArticle.date} · {featuredArticle.readTime}
            </small>
            <p>{featuredArticle.excerpt}</p>
            <div className="tags">
              {featuredArticle.tags.map(tag => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <AuthorBadge name={featuredArticle.author} role={featuredArticle.authorRole} />
            <a className="btn" href={'#article/' + featuredArticle.slug}>
              Read featured story →
            </a>
          </article>
        )}

        {!results.length && (
          <p>
            No matches.{' '}
            <button
              type="button"
              className="reset"
              onClick={() => {
                setTrack('All')
                setFilter('All')
                setQuery('')
              }}
            >
              Clear filters
            </button>
          </p>
        )}

        {careers ? (
          results.map(job => (
            <details className="job" key={job.id}>
              <summary>
                <span>
                  <small>
                    {job.programType} · {job.track} · {job.location}
                  </small>
                  {job.title}
                </span>
              </summary>
              <strong>
                {job.experience} · {job.stipendOrSalary}
              </strong>
              <p>{job.description}</p>
              <div className="jobTags" aria-label="Required skills">
                {job.skills.map(skill => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
              <a className="btn" href={'#apply/' + job.id}>
                Apply for this role →
              </a>
            </details>
          ))
        ) : (
          <div className="grid">
            {gridResults.map(a => (
              <article key={a.slug} className="project">
                <div className="storyCardHead">
                  <small>
                    {a.category} · {a.readTime}
                  </small>
                  <button
                    type="button"
                    className="shareBtn"
                    onClick={() => handleShare(a.slug)}
                    aria-label={`Copy link to ${a.title}`}
                  >
                    {copiedSlug === a.slug ? 'Copied' : 'Share'}
                  </button>
                </div>
                <h3>
                  <a href={'#article/' + a.slug}>{a.title}</a>
                </h3>
                <p>{a.excerpt}</p>
                <AuthorBadge name={a.author} role={a.authorRole} />
                <b>
                  <a href={'#article/' + a.slug}>Read article →</a>
                </b>
              </article>
            ))}
          </div>
        )}

        {!careers && (
          <div className="panel newsletterPanel">
            <div className="label">Executive briefing</div>
            <h3>Subscribe to Nexa Journal updates</h3>
            <p>
              Receive notes from our teams on vendor orchestration, event production and cloud
              engineering.
            </p>
            <form className="newsletterRow" onSubmit={handleNewsletterSubmit} noValidate>
              <div className="hpField" aria-hidden="true">
                <label>
                  Website
                  <input
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={newsletterWebsite}
                    onChange={e => setNewsletterWebsite(e.target.value)}
                  />
                </label>
              </div>
              <input
                type="email"
                required
                aria-label="Email address for journal updates"
                placeholder="Enter your email address"
                value={newsletterEmail}
                onChange={e => setNewsletterEmail(e.target.value)}
                aria-invalid={newsletterState?.tone === 'errorNote'}
              />
              <button type="submit" className="btn" disabled={newsletterSubmitting}>
                {newsletterSubmitting && <span className="btnSpinner" aria-hidden="true" />}
                {newsletterSubmitting ? 'Subscribing...' : 'Subscribe'}
              </button>
            </form>
            <div aria-live="polite">
              {newsletterState && (
                <div
                  className={newsletterState.tone}
                  role={newsletterState.tone === 'errorNote' ? 'alert' : 'status'}
                >
                  <div>{newsletterState.message}</div>
                  {newsletterState.mailto && (
                    <div style={{ marginTop: '8px' }}>
                      <a className="btnSecondary" href={newsletterState.mailto}>
                        Send request via email app
                      </a>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </section>
    </>
  )
}
