import '@fontsource/unifrakturmaguntia/latin-400.css'
import '@fontsource/playfair-display/latin-700.css'
import '@fontsource/playfair-display/latin-900.css'
import { Link } from 'react-router-dom'
import styles from './newspaper.module.scss'
import { BlogItem } from '../items'
import { formatDate, readTime } from '../blogFormat'

const WEEKDAYS = [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
]
const MONTHS = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
]

function edition(date: Date): string {
    return `${WEEKDAYS[date.getDay()]} ${date.getDate()} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`
}

// The light blog: a broadsheet. The newest essay leads, the games get a box.
export default function Newspaper({ posts }: { posts: BlogItem[] }) {
    const games = posts.filter((post) => post.app)
    const [lead, ...essays] = posts.filter((post) => !post.app)

    return (
        <div className={styles.table}>
            <div className={styles.sheet}>
                <div className={styles.dateline}>
                    <span>No. {posts.length} · Oslo</span>
                    <span>{edition(new Date())}</span>
                    <span>Price: free, opinions included</span>
                </div>
                <h1 className={styles.masthead}>The Convictions</h1>
                <div className={styles.tagline}>
                    Essays, proofs and small games by me
                </div>
                <div className={styles.doubleRule} />

                <div className={styles.front}>
                    {lead && <Lead post={lead} />}
                    {games.length > 0 && (
                        <aside className={styles.games}>
                            <h2 className={styles.gamesTitle}>
                                Games &amp; Toys
                            </h2>
                            {games.map((game) => (
                                <Link
                                    key={game.id}
                                    to={`/blog/${game.id}`}
                                    className={styles.game}
                                >
                                    <img
                                        src={game.imageSmall ?? game.image}
                                        alt=""
                                    />
                                    <span>
                                        <span className={styles.gameTitle}>
                                            {game.title}
                                        </span>
                                        <span className={styles.gameMeta}>
                                            <span>Interactive</span> ·{' '}
                                            {formatDate(game.meta.publishDate)}
                                        </span>
                                    </span>
                                </Link>
                            ))}
                            <div className={styles.cutHere}>
                                Cut along the dotted line. Or click.
                            </div>
                        </aside>
                    )}
                </div>

                {essays.length > 0 && (
                    <div className={styles.columns}>
                        {essays.map((post) => (
                            <Column key={post.id} post={post} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

function Kicker({ post, label }: { post: BlogItem; label?: string }) {
    return (
        <div className={styles.kicker}>
            {label && `${label} · `}
            <time dateTime={post.meta.publishDate}>
                {formatDate(post.meta.publishDate)}
            </time>{' '}
            · {readTime(post.body)}
        </div>
    )
}

function Lead({ post }: { post: BlogItem }) {
    const to = `/blog/${post.id}`
    return (
        <article className={styles.lead}>
            <Kicker post={post} label="Latest" />
            <h2 className={styles.leadTitle}>
                <Link to={to}>{post.title}</Link>
            </h2>
            <div className={styles.leadBody}>
                <Link to={to} tabIndex={-1} aria-hidden>
                    <img src={post.image} alt="" className={styles.photo} />
                </Link>
                <div className={styles.standfirst}>
                    <p>{post.subtitle}</p>
                    <Link to={to} className={styles.continued}>
                        Continued on page 2 →
                    </Link>
                </div>
            </div>
        </article>
    )
}

function Column({ post }: { post: BlogItem }) {
    const to = `/blog/${post.id}`
    return (
        <article className={styles.column}>
            <Link to={to} tabIndex={-1} aria-hidden>
                {/* On phones the column is as wide as the page, so it takes the wide image. */}
                <picture>
                    <source media="(max-width: 600px)" srcSet={post.image} />
                    <img
                        src={post.imageSmall ?? post.image}
                        alt=""
                        className={styles.photo}
                    />
                </picture>
            </Link>
            <Kicker post={post} />
            <h3 className={styles.columnTitle}>
                <Link to={to}>{post.title}</Link>
            </h3>
            <p className={styles.dek}>{post.subtitle}</p>
        </article>
    )
}
