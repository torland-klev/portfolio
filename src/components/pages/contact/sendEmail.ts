import emailjs from '@emailjs/browser'

// EmailJS settings. None of these are secret: the public key is meant to be in the browser.
const EMAILJS_SERVICE_ID = 'service_rofe1wb'
const EMAILJS_TEMPLATE_ID = 'template_i9u9f26'
const EMAILJS_PUBLIC_KEY = 'KAE07bYvdwiZ6DdD5'

export type Status = 'idle' | 'sending' | 'success' | 'error'

export type Letter = { name: string; email: string; message: string }

export function isEmail(value: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
}

// The problems with a letter, for example "Missing name, not a valid email".
// An empty string means that the letter can go.
export function letterErrors({ name, email, message }: Letter): string {
    const errors = []
    if (!name.trim()) errors.push('missing name')
    if (!email.trim()) errors.push('missing email')
    else if (!isEmail(email)) errors.push('not a valid email')
    if (!message.trim()) errors.push('missing message')
    const text = errors.join(', ')
    return text.charAt(0).toUpperCase() + text.slice(1)
}

export function sendEmail({ name, email, message }: Letter) {
    return emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        { domain: window.location.hostname, name, email, message },
        { publicKey: EMAILJS_PUBLIC_KEY }
    )
}
