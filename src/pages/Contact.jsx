import { useState } from 'react'
import { offers, jobs, social, company } from '../content'
import { copyToClipboard } from '../components/Ui'

export default function Contact({ apply, id, brief }) {
  const role = jobs.find(j => j.id === id)?.title || 'General application'
  const [draft, setDraft] = useState(null)
  const [copied, setCopied] = useState(false)

  function compose(e) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const subject = apply ? 'Application · ' + role : 'Enquiry · ' + data.get('Topic')
    const body = [...data].map(([key, value]) => key + ' — ' + value).join('\n')
    const mailto =
      'mailto:' +
      company.contact.email +
      '?subject=' +
      encodeURIComponent(subject) +
      '&body=' +
      encodeURIComponent(body)

    setDraft({ subject, body, mailto })
    setCopied(false)
    window.location.href = mailto
  }

  async function handleCopyDraft() {
    if (!draft) return
    const ok = await copyToClipboard(`Subject: ${draft.subject}\n\n${draft.body}`)
    if (ok) {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <section className="wrap split space contact">
      <div>
        <div className="label">{apply ? 'Careers' : 'Contact us'}</div>
        <h1>
          {apply ? (
            role
          ) : (
            <>
              Tell us what <em>you need.</em>
            </>
          )}
        </h1>
        <div className={'scene ' + (apply ? 's2' : 's3')} />
        {apply ? (
          <a href="#careers" className="more">
            ← View all roles
          </a>
        ) : (
          <>
            <a className="more" href="tel:+918688007523">
              +91 86880 07523
            </a>{' '}
            ·{' '}
            <a href={social.whatsapp} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
            <p>
              <a href={'mailto:' + company.contact.secondaryEmail}>
                {company.contact.secondaryEmail}
              </a>
              <br />
              <a href={'mailto:' + company.contact.email}>{company.contact.email}</a>
            </p>
            <p>
              Include your timeline, project size and expected deliverables. Our team aims to
              respond within 24 hours.
            </p>
            <strong>Office hours</strong>
            <p>Monday to Saturday, 9 am to 7 pm IST</p>
            <strong>Head office</strong>
            <p>{company.contact.headOffice.full}</p>
            <strong>Branch office</strong>
            <p>{company.contact.branchOffice.full}</p>
          </>
        )}
      </div>

      <form className="panel fields" onSubmit={compose}>
        <h2 className="panelTitle">{apply ? 'Your application' : 'Project enquiry'}</h2>
        <label>
          Full name
          <input name="Name" autoComplete="name" required />
        </label>
        {!apply && (
          <label>
            Company
            <input name="Company" autoComplete="organization" required />
          </label>
        )}
        <label>
          Email
          <input name="Email" type="email" autoComplete="email" required />
        </label>
        <label>
          Phone
          <input name="Phone" type="tel" autoComplete="tel" pattern=".{7,20}" required />
        </label>
        {apply ? (
          <>
            <label>
              Experience
              <input name="Experience" required />
            </label>
            <label>
              Résumé or portfolio link (optional)
              <input type="url" name="Portfolio" placeholder="https://" />
            </label>
          </>
        ) : (
          <label>
            Topic
            <select
              name="Topic"
              defaultValue={offers.find(o => o.id === id)?.title || id || 'General enquiry'}
            >
              {[
                ...new Set([
                  'General enquiry',
                  ...offers.map(o => o.title),
                  'Partner',
                  'Leadership',
                  'Proposal',
                  ...(id && !offers.some(o => o.id === id) ? [id] : [])
                ])
              ].map(x => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
        )}
        <label>
          {apply ? 'Tell us about yourself' : 'Your requirements'}
          <textarea name="Message" rows="5" defaultValue={brief} maxLength="1000" required />
        </label>
        <small>
          Review and send the draft in your email app.
          {apply ? ' Attach your résumé before sending.' : ''} You can also write to{' '}
          {company.contact.email} or {company.contact.secondaryEmail}.
        </small>
        <button type="submit" className="btn">
          Open email draft
        </button>

        {draft && (
          <div className="feedbackNote" role="status">
            <strong>Email draft prepared ({draft.subject}).</strong> No automated server submission
            is used—please review and send the draft in your email app.
            {apply && ' Remember to attach your résumé file before sending.'}
            <div className="ctaActions" style={{ marginTop: '10px' }}>
              <a className="btnSecondary" href={draft.mailto}>
                Re-open email app
              </a>
              <button type="button" className="shareBtn" onClick={handleCopyDraft}>
                {copied ? 'Copied details' : 'Copy draft details'}
              </button>
            </div>
          </div>
        )}
      </form>
    </section>
  )
}
