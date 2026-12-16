import { FormEvent, useState } from 'react'
import styles from './postcardContact.module.scss'
import '@fontsource/caveat/latin-700.css'
import scene from '../../../images/scenes/commits.svg'
import { socialLinks } from '../../socialLinks'
import { Status, letterErrors, sendEmail } from './sendEmail'

const SOCIALS = [
    { name: 'LinkedIn', url: socialLinks.linkedin },
    { name: 'GitHub', url: socialLinks.github },
    { name: 'Instagram', url: socialLinks.instagram },
    { name: 'Snapchat', url: socialLinks.snapchat },
]

// The light contact page: write on the back of a postcard, then press the stamp.
export default function PostcardContact() {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [message, setMessage] = useState('')
    const [status, setStatus] = useState<Status>('idle')
    const [error, setError] = useState('')
    const sent = status === 'success'

    async function send(event: FormEvent) {
        event.preventDefault()
        const errors = letterErrors({ name, email, message })
        setError(errors)
        if (errors) return
        setStatus('sending')
        try {
            await sendEmail({ name, email, message })
            setStatus('success')
        } catch (err) {
            // Keep the text, so the visitor can try again or copy it.
            console.error('EmailJS could not send the message.', err)
            setStatus('error')
        }
    }

    function writeAnother() {
        setName('')
        setEmail('')
        setMessage('')
        setStatus('idle')
    }

    const edit =
        (setter: (value: string) => void) =>
        (event: { target: { value: string } }) => {
            setter(event.target.value)
            setError('')
        }

    return (
        <div className={styles.page}>
            <p className={styles.lead} aria-hidden>
                Pick up a pen.
            </p>
            <form
                className={`${styles.card} ${sent ? styles.sent : ''}`}
                onSubmit={send}
                noValidate
                aria-label="Write me a postcard"
            >
                <div className={styles.letter}>
                    <label
                        htmlFor="postcard-message"
                        className={styles.greeting}
                    >
                        Dear Henrik,
                    </label>
                    <textarea
                        id="postcard-message"
                        className={styles.message}
                        value={message}
                        onChange={edit(setMessage)}
                        readOnly={sent}
                        placeholder="Interested in working together? Got some feedback? Want to chat? Write it here…"
                    />
                    <div className={styles.signature}>
                        <label htmlFor="postcard-name">Best,</label>
                        <input
                            id="postcard-name"
                            autoComplete="name"
                            value={name}
                            onChange={edit(setName)}
                            readOnly={sent}
                            placeholder="your name"
                        />
                    </div>
                </div>

                <div className={styles.address}>
                    <button
                        type="submit"
                        className={styles.stamp}
                        disabled={status === 'sending' || sent}
                    >
                        <span className={styles.stampPicture}>
                            <img src={scene} alt="" />
                        </span>
                        <span className={styles.stampText}>
                            {status === 'sending' ? 'Sending…' : 'Send'}
                        </span>
                    </button>
                    {sent && (
                        <span className={styles.postmark} aria-hidden>
                            Oslo
                            <strong>Sent</strong>
                            {new Date().getFullYear()}
                        </span>
                    )}
                    <div className={styles.lines}>
                        <span className={styles.small}>To</span>
                        <span className={styles.line}>Henrik Klev</span>
                        <span className={styles.line}>Oslo, Norway</span>
                        <label
                            htmlFor="postcard-email"
                            className={styles.small}
                        >
                            Reply to
                        </label>
                        <input
                            id="postcard-email"
                            type="email"
                            autoComplete="email"
                            className={styles.line}
                            value={email}
                            onChange={edit(setEmail)}
                            readOnly={sent}
                            placeholder="you@example.com"
                        />
                    </div>
                </div>
            </form>

            <div className={styles.note} aria-live="polite">
                {error && <p className={styles.error}>{error}</p>}
                {status === 'error' && (
                    <p className={styles.error}>
                        It seems like something's a bit off right now. Try
                        emailing me directly at{' '}
                        <a href={`mailto:${socialLinks.email}`}>
                            {socialLinks.email}
                        </a>{' '}
                        instead!
                    </p>
                )}
                {sent ? (
                    <p>
                        Thanks for the card! I'll get back to you as soon as I
                        can.{' '}
                        <button
                            type="button"
                            className={styles.again}
                            onClick={writeAnother}
                        >
                            Write another
                        </button>
                    </p>
                ) : (
                    <p>
                        Write, then press the stamp. Or find me on{' '}
                        {SOCIALS.map((social, i) => (
                            <span key={social.name}>
                                {i > 0 && ' · '}
                                <a
                                    href={social.url}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    {social.name}
                                </a>
                            </span>
                        ))}
                        , or at{' '}
                        <a href={`mailto:${socialLinks.email}`}>
                            {socialLinks.email}
                        </a>
                        .
                    </p>
                )}
            </div>
        </div>
    )
}
