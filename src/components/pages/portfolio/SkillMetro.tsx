import { CSSProperties, useEffect, useRef, useState } from 'react'
import styles from './skillMetro.module.scss'
import ProjectText from './ProjectText'
import { Project } from '../items'

// The dark portfolio: a transit map. Skills are lines, and projects are stations.
// Coordinates are in the map's own units. The map scales with its box.
// The view starts at TOP, so the empty band above the highest station is cut off.
const W = 1100
const TOP = 90
const H = 510
const AXIS_Y = 575

type LineId = 'backend' | 'payments' | 'security' | 'android' | 'frontend'

type Line = {
    id: LineId
    name: string
    color: string
    points: string
    stations: string[]
}

// Stations follow each line from west to east. Diagonals are at 45 degrees.
const LINES: Line[] = [
    {
        id: 'backend',
        name: 'Backend',
        color: '#3ff0ff',
        points: '110,300 540,300 660,180 860,180 980,300',
        stations: ['uio-msc', 'tripletex', 'ztl', 'orbit', 'firi'],
    },
    {
        id: 'payments',
        name: 'Payments',
        color: '#ff4fd8',
        points: '300,312 528,312 646,430 760,430 878,312 980,312',
        stations: ['tripletex', 'ztl', 'payex', 'firi'],
    },
    {
        id: 'security',
        name: 'Security & proofs',
        color: '#ffd95a',
        points: '110,324 340,324 486,470 834,470 980,324',
        stations: ['uio-msc', 'tripletex', 'skytale', 'firi'],
    },
    {
        id: 'android',
        name: 'Android',
        color: '#b6ff5a',
        points: '660,442 820,442',
        stations: ['payex', 'skytale'],
    },
    {
        id: 'frontend',
        name: 'Frontend',
        color: '#ff9b52',
        points: '110,470 154,470 288,336 480,336',
        stations: ['uio-engineer', 'tripletex', 'ztl'],
    },
]

type Station = {
    name: string
    year: string
    x: number
    // The station spans the lines from top to bottom.
    top: number
    bottom: number
    label: 'above' | 'below' | 'right'
}

const STATIONS: Record<string, Station> = {
    'uio-msc': {
        name: 'UiO · thesis',
        year: '2018',
        x: 110,
        top: 300,
        bottom: 324,
        label: 'above',
    },
    'uio-engineer': {
        name: 'UiO · IT',
        year: '2018',
        x: 110,
        top: 470,
        bottom: 470,
        label: 'below',
    },
    tripletex: {
        name: 'Tripletex',
        year: '2020',
        x: 300,
        top: 300,
        bottom: 336,
        label: 'above',
    },
    ztl: {
        name: 'ZTL',
        year: '2021',
        x: 480,
        top: 300,
        bottom: 336,
        label: 'above',
    },
    payex: {
        name: 'PayEx',
        year: '2022',
        x: 660,
        top: 430,
        bottom: 442,
        label: 'above',
    },
    orbit: {
        name: 'Remote & Orbit',
        year: '2023',
        x: 760,
        top: 180,
        bottom: 180,
        label: 'above',
    },
    skytale: {
        name: 'Skytale',
        year: '2025',
        x: 820,
        top: 442,
        bottom: 470,
        label: 'below',
    },
    firi: {
        name: 'Firi',
        year: '2026',
        x: 980,
        top: 300,
        bottom: 324,
        label: 'right',
    },
}

// One year mark under each station, and one for stations that share a spot.
const YEARS = Object.values(STATIONS).filter(
    (station, i, all) => all.findIndex((s) => s.x === station.x) === i
)

const pctX = (x: number) => `${(x / W) * 100}%`
const pctY = (y: number) => `${((y - TOP) / H) * 100}%`
const pctH = (dy: number) => `${(dy / H) * 100}%`

function linesAt(id: string) {
    return LINES.filter((line) => line.stations.includes(id))
}

// The striped sun from the home page, alone on the horizon.
function NeonSun() {
    return (
        <svg className={styles.sun} viewBox="0 0 400 200" aria-hidden>
            <defs>
                <linearGradient id="metro-sun" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#ff4fd8" stopOpacity="0.45" />
                    <stop offset="1" stopColor="#7a2cff" stopOpacity="0.1" />
                </linearGradient>
                {/* Gaps in the sun, wider toward the horizon. */}
                <mask id="metro-sun-stripes">
                    <rect width="400" height="200" fill="#fff" />
                    {[
                        [118, 3],
                        [138, 5],
                        [156, 7],
                        [173, 9],
                        [189, 11],
                    ].map(([y, h]) => (
                        <rect
                            key={y}
                            y={y}
                            width="400"
                            height={h}
                            fill="#000"
                        />
                    ))}
                </mask>
            </defs>
            <path
                d="M40 200 A160 160 0 0 1 360 200 Z"
                fill="url(#metro-sun)"
                stroke="#ff4fd8"
                strokeWidth="2"
                mask="url(#metro-sun-stripes)"
            />
        </svg>
    )
}

export default function SkillMetro({ projects }: { projects: Project[] }) {
    const [activeLine, setActiveLine] = useState<LineId | null>(null)
    const [selectedId, setSelectedId] = useState(projects[0].id)
    const selected = projects.find((p) => p.id === selectedId) ?? projects[0]
    const scrollRef = useRef<HTMLDivElement>(null)

    // On narrow screens the map scrolls sideways. Start at the selected station, the newest one.
    useEffect(() => {
        const box = scrollRef.current
        const station = STATIONS[selectedId]
        if (!box || !station) return
        const map = box.firstElementChild as HTMLElement
        box.scrollLeft = (station.x / W) * map.clientWidth - box.clientWidth / 2
        // Only on the first render. Later, the reader decides where the map is.
    }, [])

    const onActive = (id: string) =>
        !activeLine || linesAt(id).some((line) => line.id === activeLine)

    return (
        <div className={styles.metro}>
            <div className={styles.hero}>
                <div className={styles.horizon}>
                    <NeonSun />
                    <p className={styles.title} aria-hidden>
                        commits
                    </p>
                </div>
                <p className={styles.subtitle}>
                    Skills are lines. Projects are stations. Pick a line to see
                    where it went.
                </p>
            </div>

            <div
                className={styles.legend}
                role="group"
                aria-label="Highlight a skill line"
            >
                <button
                    className={styles.legendButton}
                    aria-pressed={activeLine === null}
                    onClick={() => setActiveLine(null)}
                >
                    All lines
                </button>
                {LINES.map((line) => (
                    <button
                        key={line.id}
                        className={styles.legendButton}
                        style={{ '--line': line.color } as CSSProperties}
                        aria-pressed={activeLine === line.id}
                        onClick={() =>
                            setActiveLine(
                                activeLine === line.id ? null : line.id
                            )
                        }
                    >
                        <span className={styles.swatch} aria-hidden />
                        {line.name}
                    </button>
                ))}
            </div>

            <div ref={scrollRef} className={styles.mapScroll}>
                <div className={styles.map}>
                    <svg viewBox={`0 ${TOP} ${W} ${H}`} aria-hidden>
                        <line
                            x1="60"
                            y1={AXIS_Y - 22}
                            x2={W - 60}
                            y2={AXIS_Y - 22}
                            className={styles.axis}
                        />
                        {LINES.map((line) => (
                            <polyline
                                key={line.id}
                                points={line.points}
                                stroke={line.color}
                                className={`${styles.line} ${
                                    activeLine && activeLine !== line.id
                                        ? styles.faded
                                        : ''
                                }`}
                                style={{ color: line.color }}
                            />
                        ))}
                    </svg>

                    {YEARS.map((station) => (
                        <span
                            key={station.x}
                            className={styles.year}
                            style={{
                                left: pctX(station.x),
                                top: pctY(AXIS_Y),
                            }}
                            aria-hidden
                        >
                            {station.year}
                        </span>
                    ))}

                    {projects.map((project) => {
                        const station = STATIONS[project.id]
                        if (!station) return null
                        const isSelected = project.id === selected.id
                        return (
                            <div key={project.id}>
                                <button
                                    className={`${styles.station} ${
                                        isSelected ? styles.selected : ''
                                    } ${onActive(project.id) ? '' : styles.dimmed}`}
                                    style={{
                                        left: pctX(station.x),
                                        top: pctY(station.top),
                                        height: `calc(30px + ${pctH(
                                            station.bottom - station.top
                                        )})`,
                                    }}
                                    aria-pressed={isSelected}
                                    aria-label={`${project.company}: ${project.project}`}
                                    onClick={() => setSelectedId(project.id)}
                                />
                                <span
                                    className={`${styles.label} ${
                                        styles[station.label]
                                    }`}
                                    style={{
                                        left: pctX(
                                            station.label === 'right'
                                                ? station.x + 26
                                                : station.x
                                        ),
                                        top: pctY(
                                            station.label === 'above'
                                                ? station.top - 22
                                                : station.label === 'below'
                                                  ? station.bottom + 22
                                                  : (station.top +
                                                        station.bottom) /
                                                    2
                                        ),
                                    }}
                                    aria-hidden
                                >
                                    {station.name}
                                </span>
                            </div>
                        )
                    })}
                </div>
            </div>

            <section
                className={styles.board}
                aria-live="polite"
                aria-labelledby="metro-project"
            >
                <div className={styles.boardHead}>
                    <span>Now at · {selected.company}</span>
                    <span className={styles.boardLines}>
                        {linesAt(selected.id).map((line) => (
                            <span
                                key={line.id}
                                style={{ backgroundColor: line.color }}
                            >
                                {line.name}
                            </span>
                        ))}
                    </span>
                </div>
                <div className={styles.boardBody}>
                    <div className={styles.meta}>
                        {selected.period} · {selected.role}
                    </div>
                    <h2 id="metro-project">{selected.project}</h2>
                    <ProjectText text={selected.text} />
                    <div className={styles.boardFoot}>
                        <ul className={styles.tags}>
                            {selected.tags.map((tag) => (
                                <li key={tag}>{tag}</li>
                            ))}
                        </ul>
                        {selected.link && (
                            <a
                                href={selected.link.url}
                                target="_blank"
                                rel="noreferrer"
                            >
                                {selected.link.label} ↗
                            </a>
                        )}
                    </div>
                </div>
            </section>
        </div>
    )
}
