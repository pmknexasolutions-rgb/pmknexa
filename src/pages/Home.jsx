import { Metrics } from '../Motion'
import { services } from '../services'
import { company, offers, partners, benefits } from '../content'
import { Intro, Icon, Process } from '../components/Ui'
import Projects from '../components/Projects'
import hero from '../assets/hero.webp'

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
          Grow Your
          <br />
          Business With <em>PMK</em>
          <br />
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
                {partners.map((p, i) => (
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




      <section className="wrap services">
        <div className="label">Our services</div>
        <h2>What would you like to do?</h2>
        <div className="cards">
          {services.map((item, i) => (
            <a key={offers[i].id} href={'#services/' + offers[i].id}>
              <div className="cardIconWrap">
                <Icon index={i} />
              </div>
              <strong>{item.card || offers[i].title}</strong>
              {offers[i].shortDescription}
              <span className="cardCta">Explore capability →</span>
            </a>
          ))}
          <a className="planCard" href="#planner">
            <strong>Plan your project</strong>
            Combine services, choose a timeline and estimate coordination time.
            <span>Build a brief →</span>
          </a>
        </div>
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

      <section className="wrap space">
        <div className="label">Selected work</div>
        <h2>From the stage to the cloud</h2>
        <Projects compact />
        <a className="more" href="#work">
          See all projects →
        </a>
      </section>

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
