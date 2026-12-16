import styles from './portfolio.module.scss'
import { projects } from './items'
import { usePageTitle, useResolvedTheme } from '../../hooks'
import SkillMetro from './portfolio/SkillMetro'
import Postcards from './portfolio/Postcards'

// Each theme has its own layout: a skill metro map in dark mode, and postcards in light mode.
export default function PortfolioPage() {
    usePageTitle('Portfolio')
    const theme = useResolvedTheme()

    return (
        <div className={styles.portfolio}>
            <h1 className={styles.visuallyHidden}>Portfolio</h1>
            {theme === 'dark' ? (
                <SkillMetro projects={projects} />
            ) : (
                <Postcards projects={projects} />
            )}
        </div>
    )
}
