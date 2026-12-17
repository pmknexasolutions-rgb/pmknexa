import { routes } from './Ui'
import { company, offers, social } from '../content'

const socialLabels = {
  twitter: 'X',
  linkedin: 'LinkedIn',
  youtube: 'YouTube',
  instagram: 'Instagram',
  whatsapp: 'WhatsApp'
}

export default function Footer() {
  return (
    <footer>
      <div className="wrap footerGrid">
        <div>
          <div className="label">PMK Nexa Solutions</div>
          <h2>
            Your growth.
            <br />
            Our network.
          </h2>
          <p className="footerMeta">
            {company.legalName}
            <br />
            Incorporated {company.incorporationDate}
          </p>
          <a href="#contact">Start a conversation →</a>
        </div>

        <div>
          <span className="footerTitle">Navigation</span>
          {Object.entries(routes).map(([key, label]) => (
            <a key={key} href={'#' + key}>
              {label}
            </a>
          ))}
          <a href="#planner">Project planner</a>
        </div>

        <div>
          <span className="footerTitle">Services</span>
          {offers.map(o => (
            <a key={o.id} href={'#services/' + o.id}>
              {o.title}
            </a>
          ))}
        </div>

        <div>
          <span className="footerTitle">Offices &amp; Connect</span>
          <p className="footerMeta">
            <strong>Head office:</strong> {company.contact.headOffice.full}
            <br />
            <strong>Branch office:</strong> {company.contact.branchOffice.full}
          </p>
          <a href={'tel:' + company.contact.phone.replace(/\s+/g, '')}>{company.contact.phone}</a>
          <a href={'mailto:' + company.contact.secondaryEmail}>{company.contact.secondaryEmail}</a>
          <a href={'mailto:' + company.contact.email}>{company.contact.email}</a>
          <div className="footerSocials">
            {Object.entries(social).map(([name, url]) => (
              <a key={url} href={url} target="_blank" rel="noopener noreferrer">
                {socialLabels[name] || name}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="wrap legal">
        © 2026 {company.legalName} <a href="#contact">Contact us</a>
      </div>
    </footer>
  )
}
