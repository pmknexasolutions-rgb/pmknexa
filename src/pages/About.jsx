import { Metrics } from '../Motion'
import { company, benefits, partners } from '../content'
import { Intro, Process } from '../components/Ui'
import EcosystemDiagram from '../components/EcosystemDiagram'

export default function About() {
  return (
    <>
      <Intro
        scene="team"
        eager
        label="About us"
        title={
          <>
            One network.
            <br />
            <em>Five capabilities.</em>
          </>
        }
      >
        <p>
          PMK Nexa Solutions Private Limited connects businesses with regional specialists across
          India. We coordinate business development, vendor sourcing, events, technology and
          marketing under one project lead.
        </p>
        <a className="btn" href="#work">
          Explore our work
        </a>
      </Intro>

      <Metrics />

      <section className="wrap space split">
        <div>
          <img
            src={company.founderImage}
            alt={company.founder}
            className="founderPhoto"
            width="1023"
            height="1537"
            loading="lazy"
            decoding="async"
          />
          <div className="label">Leadership</div>
          <h2>{company.founder}</h2>
          <strong>{company.founderTitle}</strong>
          <blockquote className="quoteBox">&ldquo;{company.founderBio}&rdquo;</blockquote>

          <div className="pillRow" aria-label="Executive pillars">
            {company.executivePillars.map(pillar => (
              <span className="infoPill" key={pillar}>
                {pillar}
              </span>
            ))}
          </div>

          <div className="ctaActions">
            <a
              className="btn"
              href={company.founderLinkedIn}
              target="_blank"
              rel="noopener noreferrer"
            >
              Connect on LinkedIn ↗
            </a>
            <a href="#contact/Leadership" className="more" style={{ margin: 0 }}>
              Contact the founder’s office →
            </a>
          </div>
        </div>

        <div className="panel">
          <div className="label">Company profile</div>
          <h2 className="panelTitle">{company.legalName}</h2>
          <p>
            Incorporated on {company.incorporationDate} in {company.registrationLocation}.
          </p>
          <p>
            Our teams check supplier credentials, set out responsibilities in service-level
            agreements and track milestones with a single project contact.
          </p>

          <div className="officeBlock">
            <div className="officeCard">
              <strong>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4" />
                </svg>
                {company.contact.headOffice.title}
              </strong>
              <p>{company.contact.headOffice.full}</p>
            </div>
            <div className="officeCard">
              <strong>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10Z" />
                  <circle cx="12" cy="11" r="2.2" />
                </svg>
                {company.contact.branchOffice.title}
              </strong>
              <p>{company.contact.branchOffice.full}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap">
        <div className="label">Why PMK</div>
        <h2>What you can expect</h2>
        {benefits.map(b => (
          <details className="accordionCard" key={b.title}>
            <summary>{b.title}</summary>
            <p>{b.description}</p>
          </details>
        ))}
      </section>

      <Process />

      <section className="wrap space">
        <div className="label">Our ecosystem</div>
        <h2>Technology and business networks</h2>
        <EcosystemDiagram />
        <div className="networks">
          {partners.map(p => (
            <div key={p.name}>
              <strong>{p.name}</strong>
              <small>{p.category}</small>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
