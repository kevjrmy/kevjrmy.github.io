import { useEffect, useRef, useState } from 'react'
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

// What a visitor can expect, beside the form: the words are in the messages
const facts = [
  { id: 'replies', icon: 'tabler:clock' },
  { id: 'languages', icon: 'tabler:language' },
  { id: 'location', icon: 'tabler:map-pin' },
] as const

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
  // Who the confirmation thanks, and the address the reply goes to, so a
  // mistyped one can be caught
  const [sentTo, setSentTo] = useState({ name: '', email: '' })
  // The card keeps the height of the form when the confirmation replaces it,
  // so nothing below it jumps
  const [cardHeight, setCardHeight] = useState<number>()

  const announceTimer = useRef<number | undefined>(undefined)
  const cardRef = useRef<HTMLDivElement>(null)
  const sentHeadingRef = useRef<HTMLHeadingElement>(null)
  const nameRef = useRef<HTMLInputElement>(null)
  const restart = useRef(false)

  // The focus follows the outcome: to the confirmation once a message is sent,
  // back to the first field when the visitor writes another
  useEffect(() => {
    if (status === 'sent') sentHeadingRef.current?.focus()
    if (status === 'idle' && restart.current) {
      restart.current = false
      nameRef.current?.focus()
    }
  }, [status])

  useEffect(() => () => window.clearTimeout(announceTimer.current), [])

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

  // Typing only clears an error, it never raises one, and it clears a failed send
  const onInput = (e: React.InputEvent<HTMLFormElement>) => {
    const el = e.target
    if (!isControl(el)) return
    if (invalid[el.name as Field]) sync(el)
    if (status === 'error') setStatus('idle')
  }

  // A send stopped by an invalid field. Each one shows its own error, in the
  // language of the page, so the browser's bubble is cancelled: it would cover
  // that error, in the language of the browser. The focus goes to the first
  // invalid field once its error is in the page, which reads it out, so nothing
  // is announced here. The whole field is scrolled into view, label included:
  // focusing the input alone can leave its label under the sticky header
  const onInvalid = (e: React.SyntheticEvent<Control>) => {
    e.preventDefault()
    const el = e.currentTarget
    setInvalid((prev) => ({ ...prev, [el.name as Field]: true }))
    if (el.form?.querySelector(':invalid') !== el) return
    window.setTimeout(() => {
      el.focus({ preventScroll: true })
      el.parentElement?.scrollIntoView({ block: 'nearest' })
    })
  }

  const onSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (status === 'sending') return
    const formEl = e.currentTarget
    const data = new FormData(formEl)
    setStatus('sending')
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })
      if (!res.ok) throw new Error(String(res.status))
      setSentTo({
        name: String(data.get('name') ?? '').trim(),
        email: String(data.get('email') ?? '').trim(),
      })
      setCardHeight(cardRef.current?.offsetHeight)
      setInvalid(noErrors)
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  const writeAnother = () => {
    restart.current = true
    setCardHeight(undefined)
    setStatus('idle')
  }

  const control = (name: Field, hint?: string) => ({
    id: `contact-${name}`,
    name,
    required: true,
    className: styles.input,
    'aria-invalid': invalid[name],
    'aria-describedby': [hint, invalid[name] && `contact-${name}-error`].filter(Boolean).join(' ') || undefined,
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

        {/* ── Left: who to reach, and how ───────────────────────────────────── */}
        <div className={styles.aside}>
          <div>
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
            <div className="icon-tile">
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

          <ul className={styles.facts} role="list">
            {facts.map(({ id, icon }) => (
              <li key={id}>
                <Icon icon={icon} width={18} height={18} aria-hidden="true" />
                {t.contact.facts[id]}
              </li>
            ))}
          </ul>
        </div>

        {/* ── Right: the form, then what happened to it ─────────────────────── */}
        <div
          ref={cardRef}
          className={`card ${styles.card}`}
          style={cardHeight ? { minHeight: cardHeight } : undefined}
        >
          {status === 'sent' ? (
            <div className={styles.sent}>
              <div className={styles.sentIcon} aria-hidden="true">
                <Icon icon="tabler:check" width={28} height={28} />
              </div>
              <h2 ref={sentHeadingRef} tabIndex={-1} className={styles.h2}>{form.sent.heading}</h2>
              <p className={styles.sentBody}>
                {form.sent.before(sentTo.name)}
                <span className={styles.sentEmail}>{sentTo.email}</span>
                {form.sent.after}
              </p>
              <button type="button" className="button-secondary" onClick={writeAnother}>
                {form.sent.again}
              </button>
            </div>
          ) : (
            <>
              <div>
                <h2 id="contact-form-heading" className={styles.h2}>{form.heading}</h2>
                <p className={styles.hint}>{form.required}</p>
              </div>

              {/* Without JavaScript the browser posts to Formspree itself, which
                  shows its own thank-you page */}
              <form
                className={styles.form}
                action={FORM_ENDPOINT}
                method="POST"
                aria-labelledby="contact-form-heading"
                aria-busy={status === 'sending'}
                onSubmit={onSubmit}
                onBlur={onBlur}
                onInput={onInput}
              >
                <input type="hidden" name="_subject" value={`Message from ${SITE_DOMAIN}`} />

                <div className={styles.row}>
                  <div className={styles.field}>
                    <label htmlFor="contact-name" className={styles.label}>{form.labels.name}</label>
                    <input
                      {...control('name')}
                      ref={nameRef}
                      type="text"
                      autoComplete="name"
                      enterKeyHint="next"
                    />
                    {error('name')}
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="contact-email" className={styles.label}>{form.labels.email}</label>
                    <input
                      {...control('email')}
                      type="email"
                      autoComplete="email"
                      autoCapitalize="none"
                      autoCorrect="off"
                      spellCheck={false}
                      enterKeyHint="next"
                    />
                    {error('email')}
                  </div>
                </div>

                <div className={styles.field}>
                  <label htmlFor="contact-message" className={styles.label}>{form.labels.message}</label>
                  <p id="contact-message-hint" className={styles.fieldHint}>{form.messageHint}</p>
                  <textarea {...control('message', 'contact-message-hint')} rows={6} />
                  {error('message')}
                </div>

                {/* Formspree's honeypot: a person never sees or fills it, a bot
                    does, and Formspree drops what it sends */}
                <div className={styles.honeypot} aria-hidden="true">
                  <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
                </div>

                {status === 'error' && (
                  <p role="alert" className={styles.alert}>
                    <Icon icon="tabler:alert-triangle" width={18} height={18} aria-hidden="true" />
                    {form.error}
                  </p>
                )}

                <button type="submit" className={`button-primary ${styles.submit}`} disabled={status === 'sending'}>
                  {status === 'sending' ? form.sending : form.submit}
                  <Icon
                    icon={status === 'sending' ? 'tabler:loader-2' : 'tabler:send'}
                    width={18}
                    height={18}
                    className={status === 'sending' ? styles.spinner : undefined}
                    aria-hidden="true"
                  />
                </button>
              </form>
            </>
          )}

          {/* One polite live region announces a field's error as the visitor leaves it */}
          <div className={styles.visuallyHidden} aria-live="polite">{announcement}</div>
        </div>

      </div>
    </section>
  )
}

export default Contact
