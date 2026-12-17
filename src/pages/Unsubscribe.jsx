import { useState, useEffect } from 'react'
import { company } from '../content'
import { unsubscribeNewsletter } from '../services/api'

const HEX_TOKEN_RE = /^[a-f0-9]{64}$/i

function getInitialTokenStatus(cleanToken) {
  if (!cleanToken) {
    return {
      tone: 'errorNote',
      kind: 'missing',
      message: 'No unsubscribe token was provided in this link.'
    }
  }
  if (!HEX_TOKEN_RE.test(cleanToken)) {
    return {
      tone: 'errorNote',
      kind: 'invalid',
      message: 'This unsubscribe link appears incomplete or invalid.'
    }
  }
  return null
}

export default function Unsubscribe({ token = '' }) {
  const cleanToken = String(token || '').trim()
  const isTokenFormatValid = HEX_TOKEN_RE.test(cleanToken)

  const [submitting, setSubmitting] = useState(false)
  const [statusState, setStatusState] = useState(() => getInitialTokenStatus(cleanToken))

  useEffect(() => {
    setSubmitting(false)
    setStatusState(getInitialTokenStatus(cleanToken))
  }, [cleanToken])

  async function handleConfirmUnsubscribe() {
    if (submitting || !isTokenFormatValid) return
    setSubmitting(true)
    setStatusState(null)

    try {
      const res = await unsubscribeNewsletter({ token: cleanToken })
      if (res.status === 'already_unsubscribed') {
        setStatusState({
          tone: 'feedbackNote',
          kind: 'already_unsubscribed',
          message:
            res.message || 'This email address is already unsubscribed from Nexa Journal updates.'
        })
      } else {
        setStatusState({
          tone: 'successNote',
          kind: 'unsubscribed',
          message: res.message || 'You have been unsubscribed from Nexa Journal updates.'
        })
      }
    } catch (err) {
      const isUnavailable = err.isNetworkError || err.isConfigError || err.status >= 500 || err.status === 429
      let message = err.message || 'Unable to process your unsubscribe request right now.'
      if (err.code === 'TOKEN_NOT_FOUND') {
        message =
          'This unsubscribe link is invalid or is no longer active. If you later resubscribed, please use the link from your newest confirmation email.'
      } else if (err.code === 'VALIDATION_ERROR') {
        message = 'This unsubscribe link appears incomplete or invalid.'
      }

      const mailto = isUnavailable
        ? `mailto:${company.contact.email}?subject=${encodeURIComponent(
            'Unsubscribe from Nexa Journal'
          )}&body=${encodeURIComponent('Please unsubscribe my email address from Nexa Journal updates.')}`
        : ''

      setStatusState({
        tone: 'errorNote',
        kind: err.code === 'TOKEN_NOT_FOUND' ? 'inactive' : 'error',
        message,
        mailto
      })
    } finally {
      setSubmitting(false)
    }
  }

  const completed =
    statusState?.kind === 'unsubscribed' || statusState?.kind === 'already_unsubscribed'
  const showConfirmButton = isTokenFormatValid && !completed

  return (
    <section className="wrap split space contact">
      <div>
        <div className="label">The Nexa Journal</div>
        <h1>
          Email <em>preferences.</em>
        </h1>
        <p>
          Manage your subscription to executive notes and technical updates from PMK Nexa
          Solutions.
        </p>
        <a className="more" href="#journal">
          ← Back to The Nexa Journal
        </a>
      </div>

      <div className="panel fields">
        <h2 className="panelTitle">Unsubscribe from updates</h2>
        {isTokenFormatValid && !completed && (
          <p style={{ margin: 0 }}>
            Click below to confirm that you want to stop receiving Nexa Journal updates at this
            email address.
          </p>
        )}

        {showConfirmButton && (
          <div className="ctaActions">
            <button
              type="button"
              className="btn"
              disabled={submitting}
              onClick={handleConfirmUnsubscribe}
            >
              {submitting && <span className="btnSpinner" aria-hidden="true" />}
              {submitting ? 'Updating preference...' : 'Confirm unsubscribe'}
            </button>
            <a className="btnSecondary" href="#journal">
              Keep subscription
            </a>
          </div>
        )}

        <div aria-live="polite">
          {statusState && (
            <div
              className={statusState.tone}
              role={statusState.tone === 'errorNote' ? 'alert' : 'status'}
            >
              <div>{statusState.message}</div>
              {statusState.mailto && (
                <div className="ctaActions" style={{ marginTop: '10px' }}>
                  <a className="btnSecondary" href={statusState.mailto}>
                    Unsubscribe via email
                  </a>
                </div>
              )}
              {completed && (
                <div className="ctaActions" style={{ marginTop: '12px' }}>
                  <a className="btnSecondary" href="#journal">
                    Return to Journal
                  </a>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
