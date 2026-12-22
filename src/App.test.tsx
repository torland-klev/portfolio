import { act, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import App from './App'
import { aiAreas, aiTags, blogItems, projects } from './components/pages/items'
import { POST_COUNT, PROJECT_COUNT } from './components/pages/home/counts'

function renderAt(path: string) {
    render(
        <MemoryRouter initialEntries={[path]}>
            <App />
        </MemoryRouter>
    )
}

test('the home page counts match the projects and the blog posts', () => {
    // Update src/components/pages/home/counts.ts when this fails.
    expect(PROJECT_COUNT).toBe(projects.length)
    expect(POST_COUNT).toBe(blogItems.length)
})

test('renders the navigation', () => {
    renderAt('/')
    for (const page of ['about', 'blog', 'portfolio', 'contact'])
        expect(screen.getByRole('link', { name: page })).toBeInTheDocument()
})

test.each([
    ['light', 'postcard'],
    ['dark', 'metro station'],
])('in %s mode, the portfolio has a %s for every project', async (theme) => {
    document.documentElement.dataset.theme = theme
    try {
        renderAt('/portfolio')
        expect(
            await screen.findByRole('heading', { name: 'Portfolio' })
        ).toBeInTheDocument()
        for (const project of projects)
            expect(
                screen.getByRole('button', {
                    name: `${project.company}: ${project.project}`,
                })
            ).toBeInTheDocument()
    } finally {
        delete document.documentElement.dataset.theme
    }
})

test('the portfolio follows the theme toggle', async () => {
    document.documentElement.dataset.theme = 'light'
    try {
        renderAt('/portfolio')
        await screen.findByRole('button', { name: /Turn the .* postcard over/ })
        act(() => {
            screen.getByRole('button', { name: /Switch to dark mode/ }).click()
        })
        expect(
            await screen.findByRole('button', { name: 'Backend line' })
        ).toBeInTheDocument()
    } finally {
        delete document.documentElement.dataset.theme
        localStorage.clear()
    }
})

test('lights up a metro line when you click it', async () => {
    document.documentElement.dataset.theme = 'dark'
    try {
        renderAt('/portfolio')
        const line = await screen.findByRole('button', {
            name: 'Payments line',
        })
        fireEvent.click(line)
        expect(line).toHaveAttribute('aria-pressed', 'true')
        fireEvent.click(line)
        expect(line).toHaveAttribute('aria-pressed', 'false')
    } finally {
        delete document.documentElement.dataset.theme
    }
})

test('marks fixed-term engagements on the metro map', async () => {
    document.documentElement.dataset.theme = 'dark'
    try {
        renderAt('/portfolio')
        const side = projects.find((p) => p.fixedTerm)!
        fireEvent.click(
            await screen.findByRole('button', {
                name: `${side.company}: ${side.project}`,
            })
        )
        expect(
            screen.getByText(`Fixed-term engagement · ${side.company}`)
        ).toBeInTheDocument()
    } finally {
        delete document.documentElement.dataset.theme
    }
})

test('opens another project on the metro map', async () => {
    document.documentElement.dataset.theme = 'dark'
    try {
        renderAt('/portfolio')
        const payex = projects.find((p) => p.id === 'payex')!
        fireEvent.click(
            await screen.findByRole('button', {
                name: `${payex.company}: ${payex.project}`,
            })
        )
        expect(
            screen.getByRole('heading', { level: 2, name: payex.project })
        ).toBeInTheDocument()
    } finally {
        delete document.documentElement.dataset.theme
    }
})

test('the about page shows every AI area and tag', async () => {
    renderAt('/about')
    expect(
        await screen.findByRole('heading', { name: 'AI & Agentic' })
    ).toBeInTheDocument()
    for (const { title } of aiAreas)
        expect(screen.getByRole('heading', { name: title })).toBeInTheDocument()
    for (const { tag } of aiTags)
        expect(screen.getByText(tag)).toBeInTheDocument()
})

test('shows every validation error when the contact form is empty', async () => {
    renderAt('/contact')
    ;(await screen.findByRole('button', { name: 'Send' })).click()
    expect(
        await screen.findByText('Missing name, missing email, missing message')
    ).toBeInTheDocument()
})

test('the dark contact terminal asks one question at a time', async () => {
    document.documentElement.dataset.theme = 'dark'
    try {
        renderAt('/contact')
        const name = await screen.findByRole('textbox', {
            name: 'IDENTIFY: what should I call you?',
        })
        fireEvent.change(name, { target: { value: 'Kari' } })
        fireEvent.keyDown(name, { key: 'Enter' })
        expect(
            await screen.findByText('> ACCESS GRANTED. Welcome, Kari.')
        ).toBeInTheDocument()

        const email = screen.getByRole('textbox', {
            name: 'RETURN ADDRESS: where can I reply?',
        })
        fireEvent.change(email, { target: { value: 'nope' } })
        fireEvent.keyDown(email, { key: 'Enter' })
        expect(
            await screen.findByText(
                '> ERROR: that does not look like an email address. Try again.'
            )
        ).toBeInTheDocument()
        // The bad address must not stay in the input.
        expect(email).toHaveValue('')
    } finally {
        delete document.documentElement.dataset.theme
    }
})

test('opens a blog post on its own page', async () => {
    // Read the title from the post, so the test survives a new title.
    const post = blogItems.find((item) => item.id === 'lucky-stabs')!
    renderAt(`/blog/${post.id}`)
    expect(
        await screen.findByRole('heading', { level: 1, name: post.title })
    ).toBeInTheDocument()
    expect(document.title).toBe(`${post.title} · Henrik Klev`)
})

test('renders a chart that a post embeds in its body', async () => {
    renderAt('/blog/knocking-down-the-house')
    const chart = await screen.findByAltText(/^Bar chart of where 2,324/)
    // Vite inlines this SVG, so the src is a data URL that react-markdown
    // would otherwise strip.
    expect(chart).toHaveAttribute('src', expect.stringMatching(/^data:image\//))
})

test('sends unknown blog posts back to the list', async () => {
    renderAt('/blog/does-not-exist')
    expect(
        await screen.findByRole('link', { name: 'Reading between the dots' })
    ).toBeInTheDocument()
})

test('toggles and remembers the theme', () => {
    renderAt('/')
    const toggle = screen.getByRole('button', {
        name: /Switch to (dark|light) mode/,
    })
    const before = document.documentElement.dataset.theme ?? 'light'
    try {
        toggle.click()
        const after = document.documentElement.dataset.theme
        expect(after).not.toBe(before)
        expect(localStorage.getItem('theme')).toBe(after)
    } finally {
        // Later tests expect the default (light) theme.
        delete document.documentElement.dataset.theme
        localStorage.removeItem('theme')
    }
})

test('opens an app post and shows the shared grid', async () => {
    class FakeSocket {
        static OPEN = 1
        static last: FakeSocket
        readyState = FakeSocket.OPEN
        binaryType = ''
        sent: string[] = []
        onopen = () => {}
        onmessage: (event: { data: unknown }) => void = () => {}
        onclose = () => {}
        constructor() {
            FakeSocket.last = this
        }
        send(message: string) {
            this.sent.push(message)
        }
        close() {}
    }
    vi.stubGlobal('WebSocket', FakeSocket)
    // jsdom has no canvas drawing.
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)

    renderAt('/blog/cells')
    expect(
        await screen.findByRole('heading', { level: 1, name: 'Cells' })
    ).toBeInTheDocument()
    expect(await screen.findByText('Connecting…')).toBeInTheDocument()

    // The server sends the full grid first: here, cells 0 and 9 on.
    const grid = new Uint8Array(10_000 / 8)
    grid[0] = 0b1
    grid[1] = 0b10
    act(() => FakeSocket.last.onmessage({ data: grid.buffer }))
    act(() => FakeSocket.last.onmessage({ data: '{"online":3}' }))
    expect(screen.getByText('Live · 3 people here')).toBeInTheDocument()
    expect(
        screen.getByText(`2/${(10_000).toLocaleString()}`)
    ).toBeInTheDocument()

    // Another visitor switches cell 5 on.
    act(() => FakeSocket.last.onmessage({ data: '{"i":5,"v":1}' }))
    expect(
        screen.getByText(`3/${(10_000).toLocaleString()}`)
    ).toBeInTheDocument()

    // Space on the focused grid switches the cell under the cursor (cell 0).
    const canvas = screen.getByLabelText(/^Shared grid of 100 by 100 cells/)
    fireEvent.keyDown(canvas, { key: ' ' })
    expect(FakeSocket.last.sent).toEqual(['{"i":0,"v":0}'])
    expect(
        screen.getByText(`2/${(10_000).toLocaleString()}`)
    ).toBeInTheDocument()

    vi.unstubAllGlobals()
})

test('labels app posts in the blog list', async () => {
    renderAt('/blog')
    expect(
        await screen.findByRole('link', { name: /^Cells/ })
    ).toBeInTheDocument()
    expect(screen.getAllByText('Interactive')).toHaveLength(
        blogItems.filter((post) => post.app).length
    )
})

test('in light mode, the blog is a newspaper led by the newest essay', async () => {
    renderAt('/blog')
    expect(
        await screen.findByRole('heading', {
            level: 1,
            name: 'The Convictions',
        })
    ).toBeInTheDocument()
    const newest = blogItems.find((post) => !post.app)!
    expect(
        screen.getByRole('heading', { level: 2, name: newest.title.trim() })
    ).toBeInTheDocument()
})

test('in dark mode, the blog is a Tekst-TV page that opens posts by number', async () => {
    document.documentElement.dataset.theme = 'dark'
    try {
        renderAt('/blog')
        expect(
            await screen.findByRole('heading', {
                level: 1,
                name: 'CONVICTIONS',
            })
        ).toBeInTheDocument()
        const linkTo = (title: string) =>
            screen.queryByRole('link', {
                name: (name) => name.startsWith(title.trim()),
            })
        for (const post of blogItems)
            expect(linkTo(post.title)).toBeInTheDocument()

        // The green button shows the games alone.
        fireEvent.click(screen.getByRole('button', { name: 'Spill' }))
        const games = blogItems.filter((post) => post.app)
        const essays = blogItems.filter((post) => !post.app)
        expect(linkTo(games[0].title)).toBeInTheDocument()
        expect(linkTo(essays[0].title)).not.toBeInTheDocument()

        // Page 110 is the newest essay.
        fireEvent.change(screen.getByLabelText(/Skriv sidenummer/), {
            target: { value: '110' },
        })
        expect(
            await screen.findByRole('heading', {
                level: 1,
                name: essays[0].title.trim(),
            })
        ).toBeInTheDocument()
    } finally {
        delete document.documentElement.dataset.theme
    }
})

test('opens the Julequiz portal', async () => {
    renderAt('/blog/julequiz')
    expect(
        await screen.findByRole('link', { name: 'Open Julequiz in a new tab' })
    ).toHaveAttribute('href', 'https://xmas-quiz-race.onrender.com/')
})

test('opens the ski jumper app', async () => {
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)
    renderAt('/blog/ski-jumper')
    expect(
        await screen.findByRole('heading', { level: 1, name: 'Ski jumper' })
    ).toBeInTheDocument()
    const ice = await screen.findByRole('button', { name: 'Draw ice' })
    fireEvent.click(ice)
    expect(ice).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: 'Jumper' })).toHaveAttribute(
        'aria-pressed',
        'false'
    )

    const gravity = screen.getByLabelText('Gravity')
    fireEvent.click(screen.getByRole('button', { name: 'Gravity: Moon' }))
    expect(gravity).toHaveValue('1.62')
    const air = screen.getByLabelText('Air density')
    fireEvent.click(screen.getByRole('button', { name: 'Air density: Vacuum' }))
    expect(air).toHaveValue('0')
    fireEvent.change(gravity, { target: { value: '20' } })
    expect(
        screen.getByText(
            `${(20).toLocaleString(undefined, { minimumFractionDigits: 2 })} m/s²`
        )
    ).toBeInTheDocument()
})
