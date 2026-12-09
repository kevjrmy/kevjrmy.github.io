import { useRef, useState } from 'react'
import { Icon } from '@iconify/react'
import { SITE_DOMAIN } from '@/constants'
import { useLocale } from '@/i18n/useLocale'
import styles from './Contact.module.css'

// ── Contact ───────────────────────────────────────────────────────────────────

// LinkedIn is the one contact link; the form is for those who don't use it
const LINKEDIN = {
  value: '/kevin-jeremy-gautier',
  href: 'https://linkedin.com/in/kevin-jeremy-gautier',
}

// The form is delivered by Formspree, which emails each message to Kevin. The
// form id is public by design: it only lets someone post to this one form.
const FORM_ENDPOINT = 'https://formspree.io/f/xzzppeor'

type Field = 'name' | 'email' | 'message'
type Status = 'idle' | 'sending' | 'sent' | 'error'

const noErrors: Record<Field, boolean> = { name: false, email: false, message: false }

// ── Component ─────────────────────────────────────────────────────────────────

const Contact: React.FC = () => {
  const { t } = useLocale()
  const { form } = t.contact

  const [status, setStatus] = useState<Status>('idle')
  // A field shows its error, and says it is invalid, only once it matches
  // :user-invalid: after the visitor has left it, or tried to send the form
  const [invalid, setInvalid] = useState(noErrors)
  const [announcement, setAnnouncement] = useState('')
  const announceTimer = useRef<number | undefined>(undefined)

  type Control = HTMLInputElement | HTMLTextAreaElement
  const isControl = (el: EventTarget): el is Control =>
    (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) && el.name in noErrors

  const sync = (el: Control) => {
    const name = el.name as Field
    const now = el.matches(':user-invalid')
    setInvalid((prev) => (prev[name] === now ? prev : { ...prev, [name]: now }))
    return now
  }

  // Leaving a field: show its error, and announce it a moment later, once the
  // screen reader has read the field that takes the focus next
  const onBlur = (e: React.FocusEvent<HTMLFormElement>) => {
    const el = e.target
    if (!isControl(el)) return
    const wasInvalid = invalid[el.name as Field]
    if (sync(el) && !wasInvalid) {
      window.clearTimeout(announceTimer.current)
      setAnnouncement('')
      const text = `${form.labels[el.name as Field]}: ${form.errors[el.name as Field]}`
      announceTimer.current = window.setTimeout(() => setAnnouncement(text), 500)
    }
  }

  // Typing only clears an error, it never raises one, and it clears the outcome
  // of the last message sent
  const onInput = (e: React.InputEvent<HTMLFormElement>) => {
    const el = e.target
    if (!isControl(el)) return
    if (invalid[el.name as Field]) sync(el)
    if (status === 'sent' || status === 'error') setStatus('idle')
  }

  // A failed send: the browser moves the focus to the first invalid field, which
  // reads its error out, so nothing is announced here
  const onInvalid = (e: React.SyntheticEvent<Control>) => {
    const name = e.currentTarget.name as Field
    setInvalid((prev) => ({ ...prev, [name]: true }))
  }

  const onSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (status === 'sending') return
    const formEl = e.currentTarget
    setStatus('sending')
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        body: new FormData(formEl),
        headers: { Accept: 'application/json' },
      })
      if (!res.ok) throw new Error(String(res.status))
      formEl.reset()
      setInvalid(noErrors)
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  const control = (name: Field) => ({
    id: `contact-${name}`,
    name,
    required: true,
    className: styles.input,
    'aria-invalid': invalid[name],
    'aria-describedby': invalid[name] ? `contact-${name}-error` : undefined,
    onInvalid,
  })

  // Shown from the same state as aria-invalid, so the eye and the ear agree
  const error = (name: Field) => invalid[name] && (
    <p id={`contact-${name}-error`} className={styles.error}>
      <Icon icon="tabler:alert-circle" width={16} height={16} aria-hidden="true" />
      {form.errors[name]}
    </p>
  )

  return (
    <section className={styles.section} aria-labelledby="contact-heading">
      <div className={styles.inner}>

        <div className={styles.intro}>
          <p className="eyebrow">{t.contact.eyebrow}</p>
          <h1 id="contact-heading" className={styles.h1}>{t.contact.h1}</h1>
          <p className={styles.lead}>{t.contact.lead}</p>
        </div>

        <a
          href={LINKEDIN.href}
          className={styles.item}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.contact.via('LinkedIn')}
        >
          <div className={styles.iconWrap}>
            <Icon icon="tabler:brand-linkedin" width={24} height={24} aria-hidden="true" />
          </div>
          <div className={styles.itemText}>
            <span className={styles.itemLabel}>LinkedIn</span>
            <span className={styles.itemValue}>{LINKEDIN.value}</span>
          </div>
          <Icon
            icon="tabler:arrow-up-right"
            width={18}
            height={18}
            className={styles.itemArrow}
            aria-hidden="true"
          />
        </a>

        <div className={styles.formBlock}>
          <div>
            <h2 id="contact-form-heading" className={styles.h2}>{form.heading}</h2>
            <p className={styles.hint}>{form.required}</p>
          </div>

          {/* Without JavaScript the browser posts to Formspree itself, which shows
              its own thank-you page */}
          <form
            className={styles.form}
            action={FORM_ENDPOINT}
            method="POST"
            aria-labelledby="contact-form-heading"
            onSubmit={onSubmit}
            onBlur={onBlur}
            onInput={onInput}
          >
            <input type="hidden" name="_subject" value={`Message from ${SITE_DOMAIN}`} />

            <div className={styles.field}>
              <label htmlFor="contact-name" className={styles.label}>{form.labels.name}</label>
              <input {...control('name')} type="text" autoComplete="name" enterKeyHint="next" />
              {error('name')}
            </div>

            <div className={styles.field}>
              <label htmlFor="contact-email" className={styles.label}>{form.labels.email}</label>
              <input
                {...control('email')}
                type="email"
                autoComplete="email"
                autoCapitalize="none"
                spellCheck={false}
                enterKeyHint="next"
              />
              {error('email')}
            </div>

            <div className={styles.field}>
              <label htmlFor="contact-message" className={styles.label}>{form.labels.message}</label>
              <textarea {...control('message')} rows={6} />
              {error('message')}
            </div>

            {/* Formspree's honeypot: a person never sees or fills it, a bot does,
                and Formspree drops what it sends */}
            <div className={styles.honeypot} aria-hidden="true">
              <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
            </div>

            <div className={styles.actions}>
              <button type="submit" className={styles.submit} disabled={status === 'sending'}>
                {status === 'sending' ? form.sending : form.submit}
                <Icon icon="tabler:send" width={18} height={18} aria-hidden="true" />
              </button>
              <p
                role="status"
                className={status === 'error' ? `${styles.status} ${styles.statusError}` : styles.status}
              >
                {status === 'sent' && form.sent}
                {status === 'error' && form.error}
              </p>
            </div>
          </form>

          {/* One polite live region announces a field's error as the visitor leaves it */}
          <div className={styles.visuallyHidden} aria-live="polite">{announcement}</div>
        </div>

      </div>
    </section>
  )
}

export default Contact
