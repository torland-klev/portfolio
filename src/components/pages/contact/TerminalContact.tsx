import { KeyboardEvent, ReactNode, useEffect, useRef, useState } from 'react'
import styles from './terminalContact.module.scss'
import BlueprintScene from '../home/BlueprintScene'
import { socialLinks } from '../../socialLinks'
import { isEmail, sendEmail } from './sendEmail'

type Kind = 'title' | 'system' | 'text' | 'ok' | 'error' | 'busy' | 'you'
type Line = { kind: Kind; text: ReactNode }

const CHANNELS = [
    { name: 'LinkedIn', url: socialLinks.linkedin },
    { name: 'GitHub', url: socialLinks.github },
    { name: 'Instagram', url: socialLinks.instagram },
    { name: 'Snapchat', url: socialLinks.snapchat },
    { name: socialLinks.email, url: `mailto:${socialLinks.email}` },
]

const PROMPTS = [
    'IDENTIFY: what should I call you?',
    'RETURN ADDRESS: where can I reply?',
    'MESSAGE: what is on your mind? Press Enter to transmit.',
]

const START: Line[] = [
    { kind: 'title', text: 'KLEV ACCESS TERMINAL' },
    {
        kind: 'system',
        text: 'Establishing secure channel ........ Done. Visitor session opened.',
    },
    {
        kind: 'text',
        text: 'Interested in working together, got some feedback, or just want to chat?',
    },
    { kind: 'system', text: `> ${PROMPTS[0]}` },
]

// The page shows the channel list after this many opening lines.
const INTRO_LINES = START.length - 1

// The dark contact page: the contact form as a terminal session, one question at a time.
export default function TerminalContact() {
    const [lines, setLines] = useState<Line[]>(START)
    const [step, setStep] = useState(0)
    const [draft, setDraft] = useState('')
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [busy, setBusy] = useState(false)
    const inputRef = useRef<HTMLTextAreaElement>(null)
    const screenRef = useRef<HTMLDivElement>(null)
    const done = step === 3

    // Keep the newest line in view.
    useEffect(() => {
        const screen = screenRef.current
        if (screen) screen.scrollTop = screen.scrollHeight
    }, [lines])

    const add = (...more: Line[]) => setLines((all) => [...all, ...more])

    async function submit() {
        if (busy || done) return
        const value = draft.trim()
        if (step === 0) {
            if (!value)
                return add({
                    kind: 'error',
                    text: '> ERROR: I need a name to call you by.',
                })
            setName(value)
            add(
                { kind: 'you', text: value },
                { kind: 'ok', text: `> ACCESS GRANTED. Welcome, ${value}.` },
                { kind: 'system', text: `> ${PROMPTS[1]}` }
            )
        } else if (step === 1) {
            if (!isEmail(value)) {
                setDraft('')
                return add(
                    { kind: 'you', text: value },
                    {
                        kind: 'error',
                        text: '> ERROR: that does not look like an email address. Try again.',
                    }
                )
            }
            setEmail(value)
            add(
                { kind: 'you', text: value },
                { kind: 'system', text: `> ${PROMPTS[2]}` }
            )
        } else {
            if (!value)
                return add({
                    kind: 'error',
                    text: '> ERROR: the message is empty.',
                })
            add(
                { kind: 'you', text: value },
                { kind: 'busy', text: '> TRANSMITTING …' }
            )
            setDraft('')
            setBusy(true)
            try {
                await sendEmail({ name, email, message: value })
                add(
                    { kind: 'ok', text: '> TRANSMITTED.' },
                    {
                        kind: 'ok',
                        text: `> Message received. I'll get back to you at ${email} as soon as I can.`,
                    },
                    { kind: 'system', text: '> Session closed.' }
                )
                setStep(3)
            } catch (err) {
                // Give the text back, so the visitor can try again or copy it.
                console.error('EmailJS could not send the message.', err)
                setDraft(value)
                add({
                    kind: 'error',
                    text: (
                        <>
                            {
                                '> TRANSMISSION FAILED. Press Enter to try again, or email me directly at '
                            }
                            <a href={`mailto:${socialLinks.email}`}>
                                {socialLinks.email}
                            </a>
                            .
                        </>
                    ),
                })
            } finally {
                setBusy(false)
            }
            return
        }
        setStep(step + 1)
        setDraft('')
    }

    function restart() {
        setLines(START)
        setStep(0)
        setDraft('')
        setName('')
        setEmail('')
        inputRef.current?.focus()
    }

    function onKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault()
            void submit()
        }
        if (event.key === 'Escape') {
            event.preventDefault()
            restart()
        }
    }

    return (
        <div className={styles.page}>
            <div className={styles.city} aria-hidden>
                <BlueprintScene />
            </div>
            <section className={styles.window} aria-label="Contact terminal">
                <div className={styles.bar}>
                    <span className={styles.dots} aria-hidden />
                    <span className={styles.barTitle}>
                        visitor@klev — access terminal — secure channel
                    </span>
                    <span className={styles.online}>● online</span>
                </div>
                <div
                    ref={screenRef}
                    className={styles.screen}
                    onClick={() => inputRef.current?.focus()}
                >
                    <div role="log" aria-live="polite">
                        {lines.slice(0, INTRO_LINES).map((line, i) => (
                            <LineView key={i} line={line} />
                        ))}
                        <p className={styles.channels}>
                            Other channels:{' '}
                            {CHANNELS.map((channel, i) => (
                                <a
                                    key={channel.name}
                                    href={channel.url}
                                    target={
                                        channel.url.startsWith('mailto:')
                                            ? undefined
                                            : '_blank'
                                    }
                                    rel="noreferrer"
                                >
                                    [{i + 1}] {channel.name}
                                </a>
                            ))}
                        </p>
                        {lines.slice(INTRO_LINES).map((line, i) => (
                            <LineView key={i + INTRO_LINES} line={line} />
                        ))}
                    </div>
                    {done ? (
                        <button
                            type="button"
                            className={styles.again}
                            onClick={restart}
                        >
                            [R] new session
                        </button>
                    ) : (
                        <div className={styles.prompt}>
                            <span className={styles.user} aria-hidden>
                                visitor@klev<span>:~$</span>
                            </span>
                            <textarea
                                ref={inputRef}
                                className={styles.input}
                                rows={1}
                                value={draft}
                                onChange={(event) =>
                                    setDraft(event.target.value)
                                }
                                onKeyDown={onKeyDown}
                                disabled={busy}
                                aria-label={PROMPTS[step]}
                                autoComplete={
                                    step === 0
                                        ? 'name'
                                        : step === 1
                                          ? 'email'
                                          : 'off'
                                }
                                spellCheck={step === 2}
                                placeholder={
                                    [
                                        'your name',
                                        'you@example.com',
                                        'type your message',
                                    ][step]
                                }
                            />
                        </div>
                    )}
                </div>
                <div className={styles.footer}>
                    <span>
                        Enter ↵ submit · Shift+Enter new line · Esc start over
                    </span>
                    <span>
                        {done ? 'SESSION CLOSED' : `STEP ${step + 1} / 3`}
                    </span>
                </div>
            </section>
        </div>
    )
}

function LineView({ line }: { line: Line }) {
    if (line.kind === 'you') {
        return (
            <p className={styles.you}>
                <span className={styles.user}>
                    visitor@klev<span>:~$</span>
                </span>{' '}
                {line.text}
            </p>
        )
    }
    return <p className={styles[line.kind]}>{line.text}</p>
}
