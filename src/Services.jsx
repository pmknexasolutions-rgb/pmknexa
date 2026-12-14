import { useState } from 'react'
import { services } from './services'

function ServiceIcon({ path }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      <path d={path} />
    </svg>
  )
}

export default function Services() {
  const [active, setActive] = useState(() =>
    window.location.hash === '#details' ? services[0] : null
  )

  return (
    <>
      <div className="strip wrap">
        {services.map(service => (
          <a key={service.title} href="#details" onClick={() => setActive(service)}>
            <ServiceIcon path={service.path} />
            {service.label}
          </a>
        ))}
      </div>
      <section className="wrap services" id="services">
        <div className="label">Our Services</div>
        <h2>How We Help Your Business</h2>
        <p>Choose a service to see how our team can help.</p>
        <div className="cards">
          {services.filter(service => service.card).map(service => (
            <a key={service.title} href="#details" onClick={() => setActive(service)}>
              <ServiceIcon path={service.path} />
              <strong>{service.card}</strong>
              {service.summary}
            </a>
          ))}
        </div>
        <div id="details" hidden={active === null}>
          {services.map(service => (
            <details key={service.title} open={active === service}>
              <summary onClick={event => {
                event.preventDefault()
                setActive(active === service ? false : service)
              }}>{service.title}</summary>
              <p>{service.description}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  )
}
