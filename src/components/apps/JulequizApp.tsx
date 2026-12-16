import { useEffect, useRef, useState } from 'react'
import styles from './julequiz.module.scss'

const QUIZ_URL = 'https://xmas-quiz-race.onrender.com/'
// On a wide screen the quiz is drawn at this size and scaled down to fit.
const DESKTOP_W = 1280
const DESKTOP_H = 800
// Below this width the quiz shows its own phone layout, at full size.
const NARROW = 560
const PHONE_H = 640

// A window onto the live quiz. The page in it is the real site.
export default function JulequizApp() {
    const viewRef = useRef<HTMLDivElement>(null)
    const [width, setWidth] = useState(0)

    useEffect(() => {
        const view = viewRef.current
        if (!view) return
        setWidth(view.clientWidth)
        if (typeof ResizeObserver === 'undefined') return
        const observer = new ResizeObserver(([entry]) =>
            setWidth(entry.contentRect.width)
        )
        observer.observe(view)
        return () => observer.disconnect()
    }, [])

    const wide = width >= NARROW
    const frameW = wide ? DESKTOP_W : width
    const frameH = wide ? DESKTOP_H : PHONE_H
    const scale = wide ? width / DESKTOP_W : 1

    return (
        <div className={styles.portal}>
            <div className={styles.bar}>
                <span className={styles.lights} aria-hidden />
                <a
                    className={styles.address}
                    href={QUIZ_URL}
                    target="_blank"
                    rel="noopener"
                >
                    xmas-quiz-race.onrender.com
                </a>
                <a
                    className={styles.open}
                    href={QUIZ_URL}
                    target="_blank"
                    rel="noopener"
                    aria-label="Open Julequiz in a new tab"
                >
                    ↗
                </a>
            </div>
            <div
                ref={viewRef}
                className={styles.view}
                style={{ height: width ? frameH * scale : undefined }}
            >
                {width > 0 && (
                    <iframe
                        className={styles.frame}
                        src={QUIZ_URL}
                        title="Julequiz"
                        loading="lazy"
                        allow="fullscreen; screen-wake-lock"
                        style={{
                            width: frameW,
                            height: frameH,
                            transform: `scale(${scale})`,
                        }}
                    />
                )}
            </div>
        </div>
    )
}
