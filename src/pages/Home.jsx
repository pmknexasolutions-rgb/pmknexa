import { Metrics } from '../Motion'
import { services } from '../services'
import { company, offers, partners, benefits } from '../content'
import { Intro, Icon, Process } from '../components/Ui'
import Projects from '../components/Projects'
import hero from '../assets/hero.webp'

const surfaceRafMap = new WeakMap()

function handleSurfacePointerMove(e, maxTilt = 3.2) {
  if (e.pointerType && e.pointerType !== 'mouse') return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const el = e.currentTarget
  const rect = el.getBoundingClientRect()
  if (!rect.width || !rect.height) return
  const px = (e.clientX - rect.left) / rect.width
  const py = (e.clientY - rect.top) / rect.height
  const prev = surfaceRafMap.get(el)
  if (prev) cancelAnimationFrame(prev)
  const id = requestAnimationFrame(() => {
    el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`)
    el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`)
    el.style.setProperty('--rx', `${((px - 0.5) * maxTilt * 2).toFixed(2)}deg`)
    el.style.setProperty('--ry', `${((0.5 - py) * maxTilt * 2).toFixed(2)}deg`)
  })
  surfaceRafMap.set(el, id)
}

function handleSurfacePointerLeave(e) {
  const el = e.currentTarget
  const prev = surfaceRafMap.get(el)
  if (prev) cancelAnimationFrame(prev)
  el.style.removeProperty('--rx')
  el.style.removeProperty('--ry')
  el.style.setProperty('--mx', '50%')
  el.style.setProperty('--my', '50%')
}

function Hero() {
  return (
    <section className="hero wrap">
      <div className="copy">
        <div className="heroBadge">
          <span className="pulseDot" aria-hidden="true" />
          <span>Connected Enterprise Ecosystem</span>
        </div>
        <svg className="curve" viewBox="0 0 160 70" fill="#75ce44" aria-hidden="true">
          <path d="M159 65Q96 -27 19 34L12 21 1 53 38 48 26 41Q91 -13 159 65M158 57Q107 -13 40 14Q110 -5 158 57" />
        </svg>
        <h1>
          <span className="heroLine heroLine1">Grow Your</span>{' '}
          <span className="heroLine heroLine2">
            Business With <em>PMK</em>
          </span>{' '}
          <span className="heroLine heroLine3">
            <span>
              Nexa Solutions
              <svg viewBox="0 0 380 34" preserveAspectRatio="none" aria-hidden="true">
                <path
                  d="M10 8Q-25 32 154 27T365 4M18 12Q-14 34 125 31"
                  pathLength="1"
                  stroke="#74d044"
                  fill="none"
                  strokeWidth="3"
                />
              </svg>
            </span>
          </span>
        </h1>
        <p>
          Find a vendor, launch a product or run an event. PMK connects you with the right people
          and coordinates the work from start to finish.
        </p>
        <div className="actions">
          <a className="btn" href="#services">
            Explore services →
          </a>
          <a href="#about">
            <i aria-hidden="true">→</i> About us
          </a>
        </div>
      </div>
      <div className="heroStage">
        <img
          className="art"
          src={hero}
          alt="Two business partners shaking hands"
          width="1149"
          height="1150"
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />

      <div className="strip wrap">
        {services.map((item, i) => (
          <a key={item.label} href={'#services/' + offers[i].id}>
            <Icon index={i} />
            {item.label}
          </a>
        ))}
      </div>

      <section className="wrap services">
        <div className="label">Our services</div>
        <h2>What would you like to do?</h2>
        <p className="servicesLead">
          Five specialized capability teams coordinated under one dedicated delivery lead.
        </p>

        <div className="cards">
          {services.map((item, i) => (
            <a
              key={offers[i].id}
              href={'#services/' + offers[i].id}
              className="serviceCard"
              onPointerMove={e => handleSurfacePointerMove(e, 3.2)}
              onPointerLeave={handleSurfacePointerLeave}
            >
              <div className="serviceCardTop">
                <div className="cardIconWrap">
                  <Icon index={i} />
                </div>

              </div>
              <strong>{item.card || offers[i].title}</strong>
              <p className="serviceCardDesc">{offers[i].shortDescription}</p>
              <span className="cardCta">
                Explore capability <span className="ctaArrow" aria-hidden="true">→</span>
              </span>
            </a>
          ))}
        </div>

        <article
          className="planFeature"
          aria-labelledby="plan-project-heading"
          onPointerMove={e => handleSurfacePointerMove(e, 1.6)}
          onPointerLeave={handleSurfacePointerLeave}
        >
          <div className="planOrbs" aria-hidden="true">
            <span className="planOrb planOrbBlue" />
            <span className="planOrb planOrbPurple" />
            <span className="planOrb planOrbGreen" />
            <span className="planGridOverlay" />
          </div>

          <div className="planFeatureCopy">
            <div className="planBadge">
              <span className="pulseDot" aria-hidden="true" />
              <span>Interactive Project Planner</span>
            </div>
            <h3 id="plan-project-heading">
              Have a project in mind? <span>Plan your project.</span>
            </h3>
            <p>Combine services, choose a timeline and estimate coordination time.</p>

            <div className="planPills" aria-label="Planner highlights">
              <span>Multi-service bundling</span>
              <span>Timeline scoping</span>
              <span>Hours-saved estimator</span>
            </div>

            <div className="planActions">
              <a className="planFeatureCta" href="#planner">
                <span>Build Your Project Brief</span>
                <span className="ctaArrow" aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          <div className="planFeatureVisual" aria-hidden="true">
            <div className="planBlueprint">
              <div className="planBlueprintTop">
                <span className="planBlueprintDots">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="planBlueprintTitle">Project Brief Builder</span>
                <span className="planBlueprintStatus">Live Scope</span>
              </div>

              <div className="planFloatingTags">
                <span>Strategy</span>
                <span>Vendors</span>
                <span>Events</span>
                <span>Tech</span>
                <span>Marketing</span>
              </div>

              <div className="planWorkflow">
                <svg className="planFlowSvg" viewBox="0 0 64 180" fill="none" preserveAspectRatio="none">
                  <path className="planFlowTrack" d="M29 28 L29 152" />
                  <path className="planFlowPulse" d="M29 28 L29 152" />
                </svg>

                <div className="planNode">
                  <span className="planNodeStep">01</span>
                  <div>
                    <strong>Select capabilities</strong>
                    <small>Bundle up to 5 specialist teams</small>
                  </div>
                </div>

                <div className="planNode">
                  <span className="planNodeStep">02</span>
                  <div>
                    <strong>Set timeline &amp; scale</strong>
                    <small>Tailored coordination model</small>
                  </div>
                </div>

                <div className="planNode isHighlighted">
                  <span className="planNodeStep">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  <div>
                    <strong>Generate structured brief</strong>
                    <small>Instant coordination savings ROI</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>
      </section>

      <section className="wrap space">
        <div className="label">Trusted ecosystem</div>
        <h2>Technology and business networks</h2>

        <div className="networkMarquee">
          <div className="networkTrack">
            {[0, 1].map(group => (
              <div
                className="networkGroup"
                key={group}
                aria-hidden={group === 1 ? 'true' : undefined}
              >
                {partners.map(p => (
                  <div className="networkCard" key={`${group}-${p.name}`}>
                    <strong>{p.name}</strong>
                    <small>{p.category}</small>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap space">
        <div className="label">Selected work</div>
        <h2>From the stage to the cloud</h2>
        <Projects compact />
        <a className="more" href="#work">
          See all projects →
        </a>
      </section>

      <div className="white">
        <Intro
          heading="h2"
          scene="team"
          label="About PMK Nexa"
          title={
            <>
              Your growth.
              <br />
              <em>Our network.</em>
            </>
          }
        >
          <p>
            Our network brings businesses, professionals and vendors together. One team coordinates
            your suppliers, specialists and deadlines. Based in Visakhapatnam and Rajam, we work
            with businesses and professionals across India.
          </p>
          <div className="aboutHighlights">
            {company.executivePillars.map(p => (
              <span className="infoPill" key={p}>
                {p}
              </span>
            ))}
          </div>
          <a className="btn" href="#about">
            Meet PMK →
          </a>
        </Intro>
      </div>

      <Metrics />

      <Process />

      <section className="wrap space">
        <div className="label">Why choose PMK</div>
        <h2>What sets our network apart</h2>
        <div className="benefitGrid">
          {benefits.map((item, i) => (
            <div className="benefitCard" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </section>


      <div className="tint">
        <Intro heading="h2" scene={2} label="Careers" title="Build your career with PMK.">
          <p>
            Explore internships and full-time roles in technology, events, marketing and business
            development.
          </p>
          <a className="btn" href="#careers">
            Browse roles
          </a>
        </Intro>
      </div>

      <section className="wrap space">
        <div className="panel ctaBanner ctaBannerHighlight">
          <div>
            <div className="label">Unified ecosystem</div>
            <h2>{company.tagline}</h2>
            <p>{company.supportingMessage}</p>
          </div>
          <div className="ctaActions">
            <a className="btn" href="#services">
              Explore services →
            </a>
            <a className="btnSecondary" href="#contact">
              Connect with us
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
