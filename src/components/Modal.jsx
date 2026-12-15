import { useEffect, useRef } from 'react'

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

export default function Modal({ isOpen, onClose, label, title, children, maxWidth }) {
  const cardRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const previousFocus = document.activeElement

    const focusTimer = requestAnimationFrame(() => {
      const target = cardRef.current?.querySelector(FOCUSABLE_SELECTOR)
      target?.focus()
    })

    function onKeyDown(e) {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
        return
      }

      if (e.key === 'Tab' && cardRef.current) {
        const focusables = [...cardRef.current.querySelectorAll(FOCUSABLE_SELECTOR)]
        if (focusables.length === 0) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      cancelAnimationFrame(focusTimer)
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
      if (previousFocus && typeof previousFocus.focus === 'function') {
        previousFocus.focus()
      }
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      className="modalBackdrop"
      role="dialog"
      aria-modal="true"
      aria-label={title || label || 'Dialog'}
      onClick={e => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        ref={cardRef}
        className="modalCard"
        style={maxWidth ? { width: `min(100%, ${maxWidth}px)` } : undefined}
      >
        {(title || label) && (
          <div className="modalHeader">
            <div>
              {label && <div className="label">{label}</div>}
              {title && <h2>{title}</h2>}
            </div>
            <button type="button" className="modalClose" aria-label="Close modal" onClick={onClose}>
              ×
            </button>
          </div>
        )}
        <div className={title || label ? 'modalBody' : undefined}>{children}</div>
      </div>
    </div>
  )
}
