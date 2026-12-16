import styles from './portfolio.module.scss'
import PostcardContact from './contact/PostcardContact'
import TerminalContact from './contact/TerminalContact'
import { usePageTitle, useResolvedTheme } from '../../hooks'

// Light mode: write a postcard. Dark mode: talk to a terminal.
export default function ContactPage() {
    usePageTitle('Contact')
    const theme = useResolvedTheme()
    return (
        <div className={styles.portfolio}>
            <h1 className={styles.visuallyHidden}>Contact</h1>
            {theme === 'dark' ? <TerminalContact /> : <PostcardContact />}
        </div>
    )
}
