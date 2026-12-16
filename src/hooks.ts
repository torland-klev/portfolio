import { useEffect, useSyncExternalStore } from 'react'

export function useMediaQuery(query: string): boolean {
    return useSyncExternalStore(
        (onChange) => {
            const mql = window.matchMedia(query)
            mql.addEventListener('change', onChange)
            return () => mql.removeEventListener('change', onChange)
        },
        () => window.matchMedia(query).matches,
        () => false
    )
}

export function usePageTitle(title?: string) {
    useEffect(() => {
        document.title = title ? `${title} · Henrik Klev` : 'Henrik Klev'
    }, [title])
}

export type Theme = 'light' | 'dark'

const DARK_QUERY = '(prefers-color-scheme: dark)'

function currentTheme(): Theme {
    const explicit = document.documentElement.dataset.theme
    if (explicit === 'light' || explicit === 'dark') return explicit
    return window.matchMedia(DARK_QUERY).matches ? 'dark' : 'light'
}

// The theme changes when the system setting changes or when the toggle sets data-theme.
function subscribeToTheme(onChange: () => void) {
    const mql = window.matchMedia(DARK_QUERY)
    mql.addEventListener('change', onChange)
    const observer = new MutationObserver(onChange)
    observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-theme'],
    })
    return () => {
        mql.removeEventListener('change', onChange)
        observer.disconnect()
    }
}

// The theme that is on screen now. Every component that uses it updates on a toggle.
export function useResolvedTheme(): Theme {
    return useSyncExternalStore(subscribeToTheme, currentTheme, () => 'light')
}

export function useTheme(): [Theme, () => void] {
    const theme = useResolvedTheme()

    function toggle() {
        const next: Theme = theme === 'dark' ? 'light' : 'dark'
        document.documentElement.dataset.theme = next
        try {
            localStorage.setItem('theme', next)
        } catch {
            // Storage can be blocked. The theme still applies for this visit.
        }
    }

    return [theme, toggle]
}
