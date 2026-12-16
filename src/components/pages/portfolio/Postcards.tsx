import { CSSProperties, useRef, useState } from 'react'
import '@fontsource/caveat/latin-700.css'
import styles from './postcards.module.scss'
import commitsScene from '../../../images/scenes/commits.svg'
import convictionsScene from '../../../images/scenes/convictions.svg'
import ProjectText from './ProjectText'
import { Project } from '../items'

// The light portfolio: one postcard per project, cut from the watercolor scenes on the home page.
// Regenerate the scenes with scripts/generate-scenes.mjs.

type Look = {
    scene: string
    // The part of the scene the card shows, as a zoom origin in percent.
    origin: [number, number]
    tilt: number
    place?: string
    short?: string
}

const LOOKS: Record<string, Look> = {
    firi: { scene: commitsScene, origin: [20, 70], tilt: -6 },
    skytale: { scene: convictionsScene, origin: [80, 60], tilt: 4 },
    orbit: {
        scene: commitsScene,
        origin: [55, 35],
        tilt: -3,
        short: 'Orbit',
    },
    payex: { scene: convictionsScene, origin: [35, 85], tilt: 5 },
    ztl: { scene: commitsScene, origin: [85, 80], tilt: -5, short: 'ZTL' },
    tripletex: { scene: convictionsScene, origin: [60, 75], tilt: 3 },
    'uio-engineer': {
        scene: commitsScene,
        origin: [40, 55],
        tilt: -4,
        place: 'Blindern',
        short: 'UiO',
    },
    'uio-msc': {
        scene: convictionsScene,
        origin: [10, 45],
        tilt: 6,
        place: 'Blindern',
        short: 'UiO',
    },
}

const FALLBACK: Look = { scene: commitsScene, origin: [50, 50], tilt: 0 }

const lookOf = (project: Project) => LOOKS[project.id] ?? FALLBACK
const yearOf = (project: Project) => project.period.match(/\d{4}/)?.[0] ?? ''

function SceneCrop({ project }: { project: Project }) {
    const { scene, origin } = lookOf(project)
    return (
        <img
            className={styles.crop}
            src={scene}
            alt=""
            style={{ transformOrigin: `${origin[0]}% ${origin[1]}%` }}
        />
    )
}

function Stamp({
    project,
    className,
}: {
    project: Project
    className: string
}) {
    return (
        <span className={className}>
            <span
                className={styles.stampTile}
                style={
                    project.logoBg
                        ? { backgroundColor: project.logoBg }
                        : undefined
                }
            >
                <img src={project.image} alt="" />
            </span>
        </span>
    )
}

export default function Postcards({ projects }: { projects: Project[] }) {
    const [selectedId, setSelectedId] = useState(projects[0].id)
    const [turned, setTurned] = useState(false)
    const stageRef = useRef<HTMLDivElement>(null)
    const selected = projects.find((p) => p.id === selectedId) ?? projects[0]
    const look = lookOf(selected)

    function pick(id: string) {
        setSelectedId(id)
        setTurned(false)
        stageRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'nearest',
        })
    }

    return (
        <div className={styles.postcards}>
            <div className={styles.intro}>
                <p className={styles.title} aria-hidden>
                    commits
                </p>
                <p className={styles.subtitle}>
                    Postcards from every place I have worked. Pick one, then
                    turn it over.
                </p>
            </div>

            <div ref={stageRef} className={styles.stage}>
                <div
                    className={`${styles.card} ${turned ? styles.turned : ''}`}
                >
                    <div
                        className={`${styles.face} ${styles.front}`}
                        inert={turned}
                    >
                        <SceneCrop project={selected} />
                        <span className={styles.frame} aria-hidden />
                        <div className={styles.greeting}>
                            <span className={styles.hand}>Greetings from</span>
                            <span className={styles.place}>
                                {look.place ?? selected.company}
                            </span>
                        </div>
                        <Stamp project={selected} className={styles.stamp} />
                        <span className={styles.postmark} aria-hidden>
                            Oslo
                            <br />
                            {yearOf(selected)}
                        </span>
                    </div>

                    <div
                        className={`${styles.face} ${styles.back}`}
                        inert={!turned}
                    >
                        <div className={styles.message}>
                            <h2 className={styles.hand}>{selected.project}</h2>
                            <ProjectText text={selected.text} />
                            <p className={`${styles.hand} ${styles.signature}`}>
                                Henrik
                            </p>
                        </div>
                        <div className={styles.address}>
                            <Stamp
                                project={selected}
                                className={styles.smallStamp}
                            />
                            <dl>
                                <div>
                                    <dt>Company</dt>
                                    <dd>{selected.company}</dd>
                                </div>
                                <div>
                                    <dt>Role</dt>
                                    <dd>{selected.role}</dd>
                                </div>
                                <div>
                                    <dt>When</dt>
                                    <dd>{selected.period}</dd>
                                </div>
                                <div>
                                    <dt>Stack</dt>
                                    <dd>{selected.tags.join(' · ')}</dd>
                                </div>
                            </dl>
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
                </div>
            </div>

            <button
                className={styles.turn}
                onClick={() => setTurned(!turned)}
                aria-label={
                    turned
                        ? `Turn the ${selected.company} postcard to the picture`
                        : `Turn the ${selected.company} postcard over`
                }
            >
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                >
                    <path d="M3 12a9 9 0 0 1 15.5-6.2L21 8" />
                    <path d="M21 3v5h-5" />
                    <path d="M21 12a9 9 0 0 1-15.5 6.2L3 16" />
                    <path d="M3 21v-5h5" />
                </svg>
                {turned ? 'Turn to the picture' : 'Turn it over'}
            </button>

            <ul className={styles.fan} aria-label="Postcards">
                {projects.map((project) => {
                    const isSelected = project.id === selected.id
                    const { tilt, short } = lookOf(project)
                    return (
                        <li key={project.id}>
                            <button
                                className={`${styles.mini} ${
                                    isSelected ? styles.miniSelected : ''
                                }`}
                                style={
                                    { '--tilt': `${tilt}deg` } as CSSProperties
                                }
                                aria-pressed={isSelected}
                                aria-label={`${project.company}: ${project.project}`}
                                onClick={() => pick(project.id)}
                            >
                                <SceneCrop project={project} />
                                <span className={styles.miniName} aria-hidden>
                                    {short ?? project.company}
                                </span>
                                <Stamp
                                    project={project}
                                    className={styles.miniStamp}
                                />
                            </button>
                        </li>
                    )
                })}
            </ul>
        </div>
    )
}
