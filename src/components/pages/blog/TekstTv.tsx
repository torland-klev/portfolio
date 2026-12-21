import '@fontsource/vt323/latin-400.css'
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import styles from './tekstTv.module.scss'
import { BlogItem } from '../items'
import { readTime } from '../blogFormat'

const WEEKDAYS = ['søn', 'man', 'tir', 'ons', 'tor', 'fre', 'lør']
const MONTHS = [
    'jan',
    'feb',
    'mar',
    'apr',
    'mai',
    'jun',
    'jul',
    'aug',
    'sep',
    'okt',
    'nov',
    'des',
]

// A 12 x 6 block-graphic sunset, like a Tekst-TV mosaic.
const MOSAIC = [
    '....gggg....',
    '..gggggggg..',
    '.oooooooooo.',
    '.mm.mmmm.mm.',
    'mm..mmmm..mm',
    'cccccccccccc',
]
    .join('')
    .split('')

type Filter = 'all' | 'games' | 'essays'

type Page = { number: string; post: BlogItem }

const pad = (n: number) => String(n).padStart(2, '0')

function useClock() {
    const [now, setNow] = useState(() => new Date())
    useEffect(() => {
        const timer = setInterval(() => setNow(new Date()), 1000)
        return () => clearInterval(timer)
    }, [])
    return now
}

// The dark blog: a Tekst-TV index page. Games start at page 101, essays at 110.
export default function TekstTv({ posts }: { posts: BlogItem[] }) {
    const now = useClock()
    const navigate = useNavigate()
    const [filter, setFilter] = useState<Filter>('all')
    const [typed, setTyped] = useState('')
    const [missing, setMissing] = useState<string | null>(null)

    const games: Page[] = posts
        .filter((post) => post.app)
        .map((post, i) => ({ number: String(101 + i), post }))
    const essays: Page[] = posts
        .filter((post) => !post.app)
        .map((post, i) => ({ number: String(110 + i), post }))

    function onType(value: string) {
        const digits = value.replace(/\D/g, '').slice(0, 3)
        setTyped(digits)
        setMissing(null)
        if (digits.length < 3) return
        const page = [...games, ...essays].find((p) => p.number === digits)
        if (page) {
            navigate(`/blog/${page.post.id}`)
        } else {
            setMissing(digits)
            setTyped('')
        }
    }

    const fastext: { filter: Filter; label: string; className: string }[] = [
        { filter: 'all', label: 'Siste', className: styles.red },
        { filter: 'games', label: 'Spill', className: styles.green },
        { filter: 'essays', label: 'Essays', className: styles.yellow },
    ]

    return (
        <div className={styles.room}>
            <div className={styles.screen}>
                <div className={styles.status}>
                    <span>
                        <span className={styles.gold}>P100</span> KLEV-TEKST
                    </span>
                    <span className={styles.hideNarrow}>100</span>
                    <span>
                        {WEEKDAYS[now.getDay()]} {now.getDate()}{' '}
                        {MONTHS[now.getMonth()]}{' '}
                        <span className={styles.gold}>
                            {pad(now.getHours())}:{pad(now.getMinutes())}:
                            {pad(now.getSeconds())}
                        </span>
                    </span>
                </div>

                <div className={styles.banner}>
                    <div className={styles.bannerText}>
                        <h1>CONVICTIONS</h1>
                        <div>Essays, bevis og små spill</div>
                    </div>
                    <div className={styles.mosaic} aria-hidden>
                        {MOSAIC.map((cell, i) => (
                            <span key={i} className={styles[`m_${cell}`]} />
                        ))}
                    </div>
                </div>

                {filter !== 'essays' && games.length > 0 && (
                    <Section
                        title="SPILL"
                        className={styles.cyanBar}
                        pages={games}
                        marker="▶"
                        markerClass={styles.lime}
                        meta={(post) => {
                            const [, month, day] =
                                post.meta.publishDate.split('-')
                            return `${day}.${month}`
                        }}
                    />
                )}
                {filter !== 'games' && essays.length > 0 && (
                    <Section
                        title="ESSAYS"
                        className={styles.yellowBar}
                        pages={essays}
                        marker="■"
                        markerClass={styles.cyan}
                        meta={(post) =>
                            readTime(post.body).replace('minutes', 'min')
                        }
                    />
                )}

                <label className={styles.prompt}>
                    Skriv sidenummer:{' '}
                    <input
                        value={typed}
                        onChange={(event) => onType(event.target.value)}
                        inputMode="numeric"
                        maxLength={3}
                        placeholder="1__"
                        className={styles.pageInput}
                    />
                    <span className={styles.muted} aria-live="polite">
                        {missing
                            ? `Side ${missing} finnes ikke`
                            : 'eller klikk en linje'}
                    </span>
                </label>

                <div className={styles.fastext}>
                    {fastext.map((button) => (
                        <button
                            key={button.filter}
                            type="button"
                            className={button.className}
                            aria-pressed={filter === button.filter}
                            onClick={() => setFilter(button.filter)}
                        >
                            {button.label}
                        </button>
                    ))}
                    <Link to="/about" className={styles.cyanButton}>
                        Om meg
                    </Link>
                </div>
            </div>
        </div>
    )
}

function Section({
    title,
    className,
    pages,
    marker,
    markerClass,
    meta,
}: {
    title: string
    className: string
    pages: Page[]
    marker: string
    markerClass: string
    meta: (post: BlogItem) => string
}) {
    return (
        <section>
            <h2 className={`${styles.bar} ${className}`}>
                <span>{title}</span>
                <span aria-hidden>SIDE</span>
            </h2>
            <ul className={styles.rows}>
                {pages.map(({ number, post }) => (
                    <li key={post.id}>
                        <Link to={`/blog/${post.id}`} className={styles.row}>
                            <span className={markerClass} aria-hidden>
                                {marker}
                            </span>
                            <span className={styles.title}>{post.title}</span>
                            <span className={styles.leader} aria-hidden />
                            <span className={styles.meta}>{meta(post)}</span>
                            <span className={styles.number}>{number}</span>
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    )
}
