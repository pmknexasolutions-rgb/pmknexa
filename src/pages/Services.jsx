import { services } from '../services'
import { offers } from '../content'
import { Intro, Icon } from '../components/Ui'

export default function Services({ id }) {
  const i = Math.max(
    0,
    offers.findIndex(s => s.id === id)
  )
  const service = offers[i]
  const isVendorNetwork = service.id === 'vendor-network'

  return (
    <>
      <Intro
        label="Services"
        title={
          <>
            One brief.
            <br />
            <em>The right team.</em>
          </>
        }
        scene={0}
      >
        <p>
          Get support for a single task or bring several teams together. Choose a service below to
          explore what’s included.
        </p>
        <div className="ctaActions">
          <a href="#planner" className="btn">
            Plan a project
          </a>
          <a href={'#contact/' + service.id} className="btnSecondary">
            Request this capability →
          </a>
        </div>
      </Intro>

      <section className="wrap catalogue">
        <aside>
          {offers.map((s, n) => (
            <a
              key={s.id}
              aria-current={i === n ? 'true' : undefined}
              href={'#services/' + s.id}
            >
              <Icon index={n} />
              <span>{services[n].label}</span>
              <span className="serviceNum">{s.number}</span>
            </a>
          ))}
        </aside>

        <div key={service.id} className="scope">
          <div className="label">Service overview · {service.number}</div>
          <h2>{service.title}</h2>
          <p>{service.description}</p>
          <ul className="scopeList">
            {service.capabilities.map(c => (
              <li key={c}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
                <span>{c}</span>
              </li>
            ))}
          </ul>
          <div className="ctaActions">
            <a className="btn" href={'#contact/' + service.id}>
              Discuss this service
            </a>
            <a className="btnSecondary" href="#planner">
              Combine in planner
            </a>
          </div>
        </div>
      </section>

      {isVendorNetwork && (
        <section className="wrap space">
          <div className="label">Vendor network</div>
          <h2>Become a service partner</h2>
          <p className="wide">
            We work with specialists in aerial surveys, construction, rooftop solar, interiors,
            printing, photography, broadcasting and cloud technology.
          </p>

          <div className="onboardingGrid">
            {service.onboardingSteps.map(s => (
              <div className="onboardingCard" key={s.step}>
                <span>Step {s.step}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="panel guaranteePanel ctaBanner">
            <div>
              <div className="label">Vendor assurance</div>
              <h3>{service.guaranteeBanner}</h3>
              <p>
                Confirm eligibility, registration fees and commission terms with PMK before
                registering.
              </p>
            </div>
            <a href="#contact/Partner" className="btn">
              Register as vendor →
            </a>
          </div>

          <div className="panel networkStatement">
            <div className="label">Unified network reach</div>
            <h3>Connected Professional Network</h3>
            <p>
              Through our network, we connect clients with the right vendors, professionals and
              specialised service providers based on their requirements. Any additional specialised
              services are represented as solutions available through our network.
            </p>
            <a href="#contact/vendor-network" className="more">
              Submit a vendor network requirement →
            </a>
          </div>
        </section>
      )}
    </>
  )
}
