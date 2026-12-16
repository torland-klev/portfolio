import styles from './projectText.module.scss'

// Lines like "Technical debt (Feb 2021 - May 2021)" are section titles.
const SECTION_TITLE = /^[^.]+\([A-Z][a-z]{2} \d{4} - [A-Z][a-z]{2} \d{4}\)$/

export default function ProjectText({ text }: { text: string }) {
    return (
        <div className={styles.projectText}>
            {text.split('\n').map((line, i) =>
                SECTION_TITLE.test(line) ? (
                    <strong key={i} className={styles.sectionTitle}>
                        {line}
                        {'\n'}
                    </strong>
                ) : (
                    <span key={i}>
                        {line}
                        {'\n'}
                    </span>
                )
            )}
        </div>
    )
}
