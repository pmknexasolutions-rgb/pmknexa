import { useState, useRef, useEffect } from 'react'
import { offers, projects, jobs, social, company } from '../content'
import { copyToClipboard } from '../components/Ui'
import {
  submitContactEnquiry,
  submitProjectEnquiry,
  submitCareerApplication
} from '../services/api'
import { readPlannerEstimate, clearPlannerEstimate } from '../utils/plannerStorage'

const MAX_RESUME_BYTES = 5 * 1024 * 1024
const ALLOWED_RESUME_EXTS = new Set(['.pdf', '.doc', '.docx'])
const ALLOWED_RESUME_MIMES = new Set([
  '',
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/octet-stream'
])

function formatBytes(bytes) {
  if (!bytes) return '0 B'
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

function validateResumeClient(file) {
  if (!file) return 'Please attach your résumé (PDF, DOC, or DOCX, max 5 MB).'
  const name = file.name || ''
  const dotIdx = name.lastIndexOf('.')
  const ext = dotIdx >= 0 ? name.slice(dotIdx).toLowerCase() : ''
  if (!ALLOWED_RESUME_EXTS.has(ext)) {
    return 'Only PDF, DOC, and DOCX files are accepted.'
  }
  if (file.type && !ALLOWED_RESUME_MIMES.has(file.type)) {
    return 'Unsupported file type. Upload a PDF, DOC, or DOCX document.'
  }
  if (file.size <= 0) {
    return 'The selected file is empty.'
  }
  if (file.size > MAX_RESUME_BYTES) {
    return 'File size exceeds the 5 MB maximum limit.'
  }
  return ''
}

function isProjectTopic(topic) {
  return (
    topic === 'Proposal' ||
    offers.some(o => o.title === topic) ||
    projects.some(p => p.category === topic)
  )
}

export default function Contact({ apply, id, brief }) {
  const role = jobs.find(j => j.id === id)?.title || 'General application'
  const fileInputRef = useRef(null)

  const initialTopic = offers.find(o => o.id === id)?.title || id || 'General enquiry'
  const isProposalRoute = !apply && id === 'Proposal' && Boolean(brief)

  const [resumeFile, setResumeFile] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [fieldErrors, setFieldErrors] = useState({})
  const [errorMsg, setErrorMsg] = useState('')
  const [result, setResult] = useState(null)
  const [fallbackDraft, setFallbackDraft] = useState(null)
  const [copied, setCopied] = useState(false)
  const [topic, setTopic] = useState(initialTopic)
  const [attachedEstimate, setAttachedEstimate] = useState(() =>
    isProposalRoute ? readPlannerEstimate({ expectedBrief: brief }) : null
  )

  useEffect(() => {
    setTopic(initialTopic)
    if (!apply && id === 'Proposal' && brief) {
      setAttachedEstimate(readPlannerEstimate({ expectedBrief: brief }))
    } else {
      clearPlannerEstimate()
      setAttachedEstimate(null)
    }
  }, [apply, id, brief, initialTopic])

  function handleTopicChange(e) {
    const nextTopic = e.target.value
    setTopic(nextTopic)
    if (nextTopic !== 'Proposal') {
      clearPlannerEstimate()
      setAttachedEstimate(null)
    }
  }

  function detachEstimate() {
    clearPlannerEstimate()
    setAttachedEstimate(null)
  }
  const topicOptions = [
    ...new Set([
      'General enquiry',
      ...offers.map(o => o.title),
      'Partner',
      'Leadership',
      'Proposal',
      ...(id && !offers.some(o => o.id === id) ? [id] : [])
    ])
  ]

  function handleResumeChange(e) {
    const file = e.target.files?.[0] || null
    setResult(null)
    if (!file) {
      setResumeFile(null)
      return
    }
    const resumeErr = validateResumeClient(file)
    if (resumeErr) {
      setResumeFile(null)
      if (fileInputRef.current) fileInputRef.current.value = ''
      setFieldErrors(prev => ({ ...prev, resume: resumeErr }))
      return
    }
    setResumeFile(file)
    setFieldErrors(prev => {
      const next = { ...prev }
      delete next.resume
      return next
    })
  }

  function clearResumeFile() {
    setResumeFile(null)
    if (fileInputRef.current) fileInputRef.current.value = ''
    setFieldErrors(prev => {
      const next = { ...prev }
      delete next.resume
      return next
    })
  }

  function buildMailtoDraft({ name, companyName, email, phone, experience, portfolioUrl, topic, message }) {
    const subject = apply ? `Application · ${role}` : `Enquiry · ${topic}`
    const pairs = apply
      ? [
          ['Role', role],
          ['Name', name],
          ['Email', email],
          ['Phone', phone],
          ['Experience', experience],
          ...(portfolioUrl ? [['Portfolio', portfolioUrl]] : []),
          ['Message', message]
        ]
      : [
          ['Name', name],
          ['Company', companyName],
          ['Email', email],
          ['Phone', phone],
          ['Topic', topic],
          ['Message', message]
        ]
    const body = pairs.map(([k, v]) => `${k} — ${v}`).join('\n')
    const mailto = `mailto:${company.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    return { subject, body, mailto }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (submitting) return

    const formEl = e.currentTarget
    const data = new FormData(formEl)
    const name = String(data.get('Name') || '').trim()
    const companyName = String(data.get('Company') || '').trim()
    const email = String(data.get('Email') || '').trim()
    const phone = String(data.get('Phone') || '').trim()
    const experience = String(data.get('Experience') || '').trim()
    const portfolioUrl = String(data.get('Portfolio') || '').trim()
    const selectedTopic = String(data.get('Topic') || topic || initialTopic).trim()
    const message = String(data.get('Message') || '').trim()
    const website = String(data.get('website') || '')

    const errs = {}
    if (!name) errs.name = 'Full name is required.'
    else if (name.length > 120) errs.name = 'Full name must be 120 characters or fewer.'

    if (!apply) {
      if (!companyName) errs.company = 'Company is required.'
      else if (companyName.length > 160) errs.company = 'Company must be 160 characters or fewer.'
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      errs.email = 'Please enter a valid email address.'
    }

    const phoneDigits = phone.replace(/\D/g, '')
    if (!phone || !/^[+\d\s().-]{7,20}$/.test(phone) || phoneDigits.length < 7 || phoneDigits.length > 15) {
      errs.phone = 'Please enter a valid phone number (7–20 characters).'
    }

    if (apply) {
      if (!experience) errs.experience = 'Experience is required.'
      if (portfolioUrl) {
        try {
          const parsed = new URL(portfolioUrl)
          if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
            errs.portfolioUrl = 'Portfolio link must start with https:// or http://.'
          }
        } catch {
          errs.portfolioUrl = 'Please enter a valid URL (e.g. https://...).'
        }
      }
      const resumeErr = validateResumeClient(resumeFile)
      if (resumeErr) errs.resume = resumeErr
    }

    if (!message) errs.message = 'Please enter your message.'
    else if (message.length > 1000) errs.message = 'Message must be 1000 characters or fewer.'

    if (Object.keys(errs).length > 0) {
      setFieldErrors(errs)
      setErrorMsg('Please correct the highlighted fields and try again.')
      setResult(null)
      return
    }

    setSubmitting(true)
    setFieldErrors({})
    setErrorMsg('')
    setResult(null)
    setFallbackDraft(null)
    setCopied(false)

    const sourceRoute = window.location.hash || (apply ? '#apply' : '#contact')

    try {
      let apiRes
      let submissionKind = 'contact'

      if (apply) {
        submissionKind = 'application'
        const payload = new FormData()
        payload.set('jobId', id || 'general')
        payload.set('roleTitle', role)
        payload.set('name', name)
        payload.set('email', email)
        payload.set('phone', phone)
        payload.set('experience', experience)
        if (portfolioUrl) payload.set('portfolioUrl', portfolioUrl)
        payload.set('message', message)
        payload.set('website', website)
        payload.set('resume', resumeFile)
        apiRes = await submitCareerApplication(payload)
      } else if (isProjectTopic(selectedTopic)) {
        submissionKind = 'project'
        const plannerEstimate =
          selectedTopic === 'Proposal' && isProposalRoute ? attachedEstimate : null
        apiRes = await submitProjectEnquiry({
          name,
          company: companyName,
          email,
          phone,
          service: selectedTopic,
          message,
          sourceRoute,
          website,
          ...(plannerEstimate ? { plannerEstimate } : {})
        })
        clearPlannerEstimate()
        setAttachedEstimate(null)
      } else {
        clearPlannerEstimate()
        setAttachedEstimate(null)
        apiRes = await submitContactEnquiry({
          name,
          company: companyName,
          email,
          phone,
          topic: selectedTopic,
          message,
          sourceRoute,
          website
        })
      }

      setResult({ kind: submissionKind, ...apiRes })
      formEl.reset()
      setResumeFile(null)
      if (fileInputRef.current) fileInputRef.current.value = ''
    } catch (err) {
      setFieldErrors(err.fields || {})
      setErrorMsg(err.message || 'Unable to submit right now. Please try again.')
      if (err.isNetworkError || err.isConfigError || err.status >= 500) {
        setFallbackDraft(
          buildMailtoDraft({
            name,
            companyName,
            email,
            phone,
            experience,
            portfolioUrl,
            topic: selectedTopic,
            message
          })
        )
      }
    } finally {
      setSubmitting(false)
    }
  }

  async function handleCopyDraft() {
    if (!fallbackDraft) return
    const ok = await copyToClipboard(`Subject: ${fallbackDraft.subject}\n\n${fallbackDraft.body}`)
    if (ok) {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const emailPartialOrFailed =
    result && (result.emailNotificationStatus === 'failed' || result.emailNotificationStatus === 'partial')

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
            <div className="contactChannels">
              <a className="contactChannelCard" href="tel:+918688007523">
                <span className="contactChannelIcon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </span>
                <div>
                  <small>Direct Phone</small>
                  <strong>+91 86880 07523</strong>
                </div>
              </a>

              <a
                className="contactChannelCard"
                href={social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="contactChannelIcon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                  </svg>
                </span>
                <div>
                  <small>WhatsApp Desk</small>
                  <strong>Message on WhatsApp ↗</strong>
                </div>
              </a>

              <a className="contactChannelCard" href={'mailto:' + company.contact.secondaryEmail}>
                <span className="contactChannelIcon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </span>
                <div>
                  <small>Official Email</small>
                  <strong>{company.contact.secondaryEmail}</strong>
                </div>
              </a>

              <a className="contactChannelCard" href={'mailto:' + company.contact.email}>
                <span className="contactChannelIcon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </span>
                <div>
                  <small>Enquiries Desk</small>
                  <strong>{company.contact.email}</strong>
                </div>
              </a>
            </div>

            <p>
              Include your timeline, project size and expected deliverables. Our team aims to
              respond within 24 hours.
            </p>
            <div className="officeBlock">
              <div className="officeCard">
                <strong>Office hours</strong>
                <p>Monday to Saturday, 9 am to 7 pm IST</p>
              </div>
              <div className="officeCard">
                <strong>Head office</strong>
                <p>{company.contact.headOffice.full}</p>
              </div>
              <div className="officeCard">
                <strong>Branch office</strong>
                <p>{company.contact.branchOffice.full}</p>
              </div>
            </div>
          </>
        )}
      </div>

      <form className="panel fields" onSubmit={handleSubmit} noValidate>
        <h2 className="panelTitle">{apply ? 'Your application' : 'Project enquiry'}</h2>

        <div className="hpField" aria-hidden="true">
          <label>
            Website
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        <div className={apply ? undefined : 'fieldGrid'}>
          <label>
            Full name
            <input
              name="Name"
              autoComplete="name"
              maxLength={120}
              required
              aria-invalid={Boolean(fieldErrors.name)}
            />
            {fieldErrors.name && <span className="fieldError">{fieldErrors.name}</span>}
          </label>

          {!apply && (
            <label>
              Company
              <input
                name="Company"
                autoComplete="organization"
                maxLength={160}
                required
                aria-invalid={Boolean(fieldErrors.company)}
              />
              {fieldErrors.company && <span className="fieldError">{fieldErrors.company}</span>}
            </label>
          )}
        </div>

        <div className="fieldGrid">
          <label>
            Email
            <input
              name="Email"
              type="email"
              autoComplete="email"
              maxLength={180}
              required
              aria-invalid={Boolean(fieldErrors.email)}
            />
            {fieldErrors.email && <span className="fieldError">{fieldErrors.email}</span>}
          </label>

          <label>
            Phone
            <input
              name="Phone"
              type="tel"
              autoComplete="tel"
              pattern=".{7,20}"
              maxLength={20}
              required
              aria-invalid={Boolean(fieldErrors.phone)}
            />
            {fieldErrors.phone && <span className="fieldError">{fieldErrors.phone}</span>}
          </label>
        </div>

        {apply ? (
          <>
            <label>
              Experience
              <input
                name="Experience"
                maxLength={120}
                required
                aria-invalid={Boolean(fieldErrors.experience)}
              />
              {fieldErrors.experience && <span className="fieldError">{fieldErrors.experience}</span>}
            </label>

            <label>
              Résumé or portfolio link (optional)
              <input
                type="url"
                name="Portfolio"
                placeholder="https://"
                maxLength={300}
                aria-invalid={Boolean(fieldErrors.portfolioUrl)}
              />
              {fieldErrors.portfolioUrl && (
                <span className="fieldError">{fieldErrors.portfolioUrl}</span>
              )}
            </label>

            <div>
              <label htmlFor="resume-upload">
                Attach résumé (PDF, DOC, or DOCX, max 5 MB)
              </label>
              <input
                ref={fileInputRef}
                id="resume-upload"
                name="resume"
                type="file"
                accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                onChange={handleResumeChange}
                required
                aria-invalid={Boolean(fieldErrors.resume)}
              />
              {resumeFile && (
                <div className="fileMeta">
                  <span>
                    Selected: <strong>{resumeFile.name}</strong> ({formatBytes(resumeFile.size)})
                  </span>
                  <button type="button" className="shareBtn" onClick={clearResumeFile}>
                    Remove
                  </button>
                </div>
              )}
              {fieldErrors.resume && <span className="fieldError">{fieldErrors.resume}</span>}
            </div>
          </>
        ) : (
          <>
            <label>
              Topic
              <select name="Topic" value={topic} onChange={handleTopicChange}>
                {topicOptions.map(x => (
                  <option key={x}>{x}</option>
                ))}
              </select>
              {(fieldErrors.topic || fieldErrors.service) && (
                <span className="fieldError">{fieldErrors.topic || fieldErrors.service}</span>
              )}
            </label>
            {attachedEstimate && topic === 'Proposal' && (
              <div className="fileMeta">
                <span>
                  Planner estimate attached ({attachedEstimate.selectedServices.length} services ·{' '}
                  {attachedEstimate.durationMonths}{' '}
                  {attachedEstimate.durationMonths === 1 ? 'month' : 'months'})
                </span>
                <button type="button" className="shareBtn" onClick={detachEstimate}>
                  Remove
                </button>
              </div>
            )}
          </>
        )}

        <label>
          {apply ? 'Tell us about yourself' : 'Your requirements'}
          <textarea
            name="Message"
            rows="5"
            defaultValue={brief}
            maxLength={1000}
            required
            aria-invalid={Boolean(fieldErrors.message)}
          />
          {fieldErrors.message && <span className="fieldError">{fieldErrors.message}</span>}
        </label>

        <small>
          Submissions are saved directly to PMK Nexa Solutions. You can also write to{' '}
          {company.contact.email} or {company.contact.secondaryEmail}.
        </small>

        <button type="submit" className="btn" disabled={submitting}>
          {submitting && <span className="btnSpinner" aria-hidden="true" />}
          {submitting
            ? apply
              ? 'Submitting application...'
              : 'Sending enquiry...'
            : apply
              ? 'Submit application'
              : 'Submit enquiry'}
        </button>

        <div aria-live="polite">
          {errorMsg && (
            <div className="errorNote" role="alert">
              <strong>{errorMsg}</strong>
              {fallbackDraft && (
                <div style={{ marginTop: '8px' }}>
                  You can retry above, or intentionally send your details using your email app:
                  <div className="ctaActions" style={{ marginTop: '10px' }}>
                    <a className="btnSecondary" href={fallbackDraft.mailto}>
                      Open email app instead
                    </a>
                    <button type="button" className="shareBtn" onClick={handleCopyDraft}>
                      {copied ? 'Copied details' : 'Copy details'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {result && (
            <div
              className={emailPartialOrFailed ? 'warningNote' : 'successNote'}
              role="status"
            >
              <strong>
                {result.kind === 'application'
                  ? 'Application saved.'
                  : result.kind === 'project'
                    ? 'Project enquiry saved.'
                    : 'Enquiry saved.'}
              </strong>{' '}
              Reference ID: <code>{result.id}</code>.
              {result.resume?.originalFilename && (
                <div>
                  Uploaded résumé: <strong>{result.resume.originalFilename}</strong> (
                  {formatBytes(result.resume.sizeBytes)})
                </div>
              )}
              {result.plannerEstimate && (
                <div>
                  Server-verified planner estimate:{' '}
                  <strong>{result.plannerEstimate.estimatedHoursSaved} hours saved</strong>
                </div>
              )}
              <div style={{ marginTop: '4px' }}>
                {result.emailNotificationStatus === 'sent'
                  ? 'Confirmation emails were sent to our team and your email address.'
                  : 'Your submission was saved securely, though confirmation email delivery could not be completed at this time.'}
              </div>
            </div>
          )}
        </div>
      </form>
    </section>
  )
}
