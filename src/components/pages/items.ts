import { ComponentType, lazy, LazyExoticComponent } from 'react'
import { TagCategory, TagWithCategory } from '../common/Tags'
import webDevCover from '../../images/piczo.jpg'
import defaultAuthor from '../../images/henrik-avatar.jpg'
import firiLogo from '../../images/logos/firi.svg'
import securityReviewLogo from '../../images/logos/security-review.svg'
import skytaleLogo from '../../images/logos/skytale.png'
import orbitLogo from '../../images/logos/orbit.svg'
import payexLogo from '../../images/logos/payex.svg'
import ztlLogo from '../../images/logos/ztl.svg'
import tripletexLogo from '../../images/logos/tripletex.svg'
import uioLogo from '../../images/logos/uio.jpg'
import uioWide from '../../images/uio-wide.jpg'
import uioSeal from '../../images/uio-seal.jpg'
import imfChart3 from '../../images/imf-chart3.png'
import intentTestFlow from '../../images/do-you-feel-lucky.jpg'
import possessionOutcomes from '../../images/possession-outcomes.svg'
import skiJumperCover from '../../images/ski-jumper-cover.svg'
import julequizRace from '../../images/julequiz-race.webp'

export const skillTags: TagWithCategory[] = [
    { tag: 'Kotlin', category: TagCategory.LANGUAGE },
    { tag: 'Java', category: TagCategory.LANGUAGE },
    { tag: 'Go', category: TagCategory.LANGUAGE },
    { tag: 'C#', category: TagCategory.LANGUAGE },
    { tag: 'TypeScript', category: TagCategory.LANGUAGE },
    { tag: 'Dart', category: TagCategory.LANGUAGE },
    { tag: 'Swift', category: TagCategory.LANGUAGE },
    { tag: 'Python', category: TagCategory.LANGUAGE },
    { tag: 'PHP', category: TagCategory.LANGUAGE },
    { tag: 'SQL', category: TagCategory.LANGUAGE },
    { tag: 'Android', category: TagCategory.FRAMEWORK },
    { tag: 'Jetpack Compose', category: TagCategory.FRAMEWORK },
    { tag: 'Flutter', category: TagCategory.FRAMEWORK },
    { tag: 'React', category: TagCategory.FRAMEWORK },
    { tag: 'React Native', category: TagCategory.FRAMEWORK },
    { tag: 'Next.js', category: TagCategory.FRAMEWORK },
    { tag: 'Node.js', category: TagCategory.FRAMEWORK },
    { tag: '.NET', category: TagCategory.FRAMEWORK },
    { tag: 'Spring', category: TagCategory.FRAMEWORK },
    { tag: 'Laravel', category: TagCategory.FRAMEWORK },
    { tag: 'JUnit', category: TagCategory.FRAMEWORK },
    { tag: 'Mockito', category: TagCategory.FRAMEWORK },
    { tag: 'AWS', category: TagCategory.DEVOPS },
    { tag: 'Azure', category: TagCategory.DEVOPS },
    { tag: 'Azure DevOps', category: TagCategory.DEVOPS },
    { tag: 'Docker', category: TagCategory.DEVOPS },
    { tag: 'Docker Compose', category: TagCategory.DEVOPS },
    { tag: 'Kubernetes', category: TagCategory.DEVOPS },
    { tag: 'Terraform', category: TagCategory.DEVOPS },
    { tag: 'Grafana', category: TagCategory.DEVOPS },
    { tag: 'New Relic', category: TagCategory.DEVOPS },
    { tag: 'Prometheus', category: TagCategory.DEVOPS },
    { tag: 'Kibana', category: TagCategory.DEVOPS },
    { tag: 'Jenkins', category: TagCategory.DEVOPS },
    { tag: 'PostgreSQL', category: TagCategory.TECHNOLOGY },
    { tag: 'MongoDB', category: TagCategory.TECHNOLOGY },
    { tag: 'Redis', category: TagCategory.TECHNOLOGY },
    { tag: 'GraphQL', category: TagCategory.TECHNOLOGY },
    { tag: 'Firebase', category: TagCategory.TECHNOLOGY },
    { tag: 'Firestore', category: TagCategory.TECHNOLOGY },
    { tag: 'FCM', category: TagCategory.TECHNOLOGY },
    { tag: 'SignalR', category: TagCategory.TECHNOLOGY },
    { tag: 'WebRTC', category: TagCategory.TECHNOLOGY },
    { tag: 'Git', category: TagCategory.TOOL },
    { tag: 'GitHub', category: TagCategory.TOOL },
    { tag: 'Bitbucket', category: TagCategory.TOOL },
    { tag: 'Jira', category: TagCategory.TOOL },
    { tag: 'IntelliJ IDEA', category: TagCategory.TOOL },
    { tag: 'Android Studio', category: TagCategory.TOOL },
    { tag: 'VS Code', category: TagCategory.TOOL },
    { tag: 'Gradle', category: TagCategory.TOOL },
    { tag: 'Maven', category: TagCategory.TOOL },
    { tag: 'KeY', category: TagCategory.TOOL },
    { tag: 'OLM', category: TagCategory.OTHER },
    { tag: 'PSD2', category: TagCategory.OTHER },
    { tag: 'Open Banking', category: TagCategory.OTHER },
    { tag: 'Bitcoin', category: TagCategory.OTHER },
    { tag: 'Ethereum', category: TagCategory.OTHER },
    { tag: 'Blockchain', category: TagCategory.OTHER },
    { tag: 'Crypto custody', category: TagCategory.OTHER },
    { tag: 'KYC/AML', category: TagCategory.OTHER },
    { tag: 'MiCA', category: TagCategory.OTHER },
    { tag: 'JML', category: TagCategory.OTHER },
    { tag: 'Agile', category: TagCategory.OTHER },
].sort((a, b) => a.tag.localeCompare(b.tag))

// The about page shows these in the AI section, not in the skills list.
export const aiTags: TagWithCategory[] = [
    'Claude Code',
    'Cursor',
    'Codex',
    'LLM APIs',
    'Structured output',
    'Tool calling',
    'MCP',
    'Agent orchestration',
    'Subagents',
    'Agent skills',
    'Browser automation',
    'Guardrails',
    'LLM observability',
].map((tag) => ({ tag, category: TagCategory.AI }))

export type AiArea = { title: string; text: string }

export const aiAreas: AiArea[] = [
    {
        title: 'Agentic development',
        text:
            'I use coding agents every day, on Go and TypeScript systems that span many repositories. ' +
            'They investigate, implement and test. I own the design, the review and the result.',
    },
    {
        title: 'LLM features',
        text:
            'I integrate LLM APIs into applications, and use them to turn messy text and documents ' +
            'into structured, typed data that the rest of the system can use.',
    },
    {
        title: 'Agents and MCP servers',
        text:
            'I build agents that call tools, and the MCP servers that give them access to those tools. ' +
            'A good tool for an agent is like a good API: small, clear and hard to misuse.',
    },
    {
        title: 'Multi-agent workflows',
        text:
            'I split large tasks between agents with separate roles. ' +
            'They work in parallel, each with its own context.',
    },
    {
        title: 'Guardrails and observability',
        text:
            'I limit what an agent can reach, and keep a human in front of the steps that matter. ' +
            'Tracing and monitoring show what the agent did, and why.',
    },
    {
        title: 'Context engineering',
        text:
            'I write the skills and repository rules that agents follow, ' +
            'so that their code uses the shared libraries and conventions of the team.',
    },
]

// Tags on the portfolio cards that are not in the skills list above.
const extraTagCategories: Record<string, TagCategory> = {
    Backend: TagCategory.OTHER,
    Crypto: TagCategory.OTHER,
    Fintech: TagCategory.OTHER,
    Architecture: TagCategory.OTHER,
    'Legacy modernization': TagCategory.OTHER,
    'Internal tools': TagCategory.OTHER,
    'End-to-end encryption': TagCategory.OTHER,
    'Deductive verification': TagCategory.OTHER,
    'Formal methods': TagCategory.OTHER,
    'Dynamic logic': TagCategory.OTHER,
    'ISO 20022': TagCategory.OTHER,
    'Nexo Acquirer': TagCategory.OTHER,
    Olm: TagCategory.OTHER,
    Megolm: TagCategory.OTHER,
    Frontend: TagCategory.OTHER,
    DevOps: TagCategory.DEVOPS,
    Monitoring: TagCategory.DEVOPS,
    'Microsoft Azure': TagCategory.DEVOPS,
    Tomcat: TagCategory.DEVOPS,
    Ktor: TagCategory.FRAMEWORK,
    Dagger: TagCategory.FRAMEWORK,
    'JUnit 4': TagCategory.FRAMEWORK,
    'React Redux': TagCategory.FRAMEWORK,
    'React Saga': TagCategory.FRAMEWORK,
    'React Router': TagCategory.FRAMEWORK,
    Cypress: TagCategory.FRAMEWORK,
    Vite: TagCategory.TOOL,
    Webpack: TagCategory.TOOL,
    npm: TagCategory.TOOL,
    ORM: TagCategory.TECHNOLOGY,
    MariaDB: TagCategory.TECHNOLOGY,
    Sass: TagCategory.LANGUAGE,
    JSP: TagCategory.LANGUAGE,
}

const skillCategory = new Map(
    [...skillTags, ...aiTags].map((t) => [t.tag.toLowerCase(), t.category])
)

// Give a card tag the same category, and so the same color, as in the skills section.
export function withCategory(tag: string): TagWithCategory {
    return {
        tag,
        category:
            skillCategory.get(tag.toLowerCase()) ??
            extraTagCategories[tag] ??
            TagCategory.OTHER,
    }
}

export type StoryItem = {
    title: string
    cardTitle: string
    cardDetailedText: string
}

export const storyItems: StoryItem[] = [
    {
        title: 'June 1995',
        cardTitle: 'Genesis',
        cardDetailedText:
            'Twas on a delightful summer evening that the future developer was born in the ' +
            'southernmost hospital that Norway had to offer. The rumors of the magnificent child haunt the ' +
            'halls to this day.',
    },
    {
        title: 'December 1995',
        cardTitle: 'Christmas Past',
        cardDetailedText:
            "Henrik celebrated his first christmas. He remembers exceptionally little, but he's assured the time " +
            'was splendid.',
    },
    {
        title: 'August 2000',
        cardTitle: 'Millennial',
        cardDetailedText:
            'Celebrating the end of a millennium and survival of Y2K, Henrik started his 19 year long journey of achieving ' +
            'a small piece of paper presenting the underwhelming title "VITNEMÅL". After eventually receiving the paper, ' +
            "Henrik promptly stashed it away somewhere he's now forgotten.",
    },
    {
        title: 'December 2001',
        cardTitle: 'Marvel In Modernity',
        cardDetailedText:
            "Henrik received a DVD of Harry Potter and the Philosopher's Stone. He did not have a DVD player. The DVD was replaced by a VHS.",
    },
    {
        title: 'June 2014',
        cardTitle: 'All play and no work',
        cardDetailedText:
            "13 long years, and a whole lot of puberty later, Henrik graduated from high school. Adhering to Norway's " +
            'long traditions, he celebrated by drinking ungodly amounts of beer.',
    },
    {
        title: 'July 2015',
        cardTitle: 'The Year-Long Hangover Cure',
        cardDetailedText:
            'Is the best way to cure a graduation-party hangover to join the Norwegian Armed Forces? Probably not. ' +
            'Still, after a year of mandatory service in the frantic cold the northern lands had to offer, Henrik resigned from his position as lance corporal. ' +
            'It was time to start a new chapter in the big city.',
    },
    {
        title: 'August 2015',
        cardTitle: 'Chasing The Paper',
        cardDetailedText:
            'Remember the illustrious paper Henrik started chasing over a decade ago? There were still five years to go.',
    },
    {
        title: 'June 2020',
        cardTitle: 'Five Years Later',
        cardDetailedText:
            'Five years after it was five years to go, the paper was achieved: an MSc in Informatics, and a thesis on formally verifying the Norwegian election software. It was time to chase another type of paper.',
    },
    {
        title: 'October 2020',
        cardTitle: 'Money, Money, Money',
        cardDetailedText:
            'Henrik joined Tripletex, and learned that accountants care a great deal about bank reconciliation. Now, so does he.',
    },
    {
        title: 'November 2021',
        cardTitle: 'Open Sesame',
        cardDetailedText:
            'Henrik joined the fintech scale-up ZTL Payment Solutions, and got to know PSD2 and Open Banking a little too well.',
    },
    {
        title: 'May 2022',
        cardTitle: "Always tappin'",
        cardDetailedText:
            'Crime. Crime never sleeps. Neither does money. Henrik joined PayEx to make it easier for people to spend money. Albeit, he made it harder to do crime.',
    },
    {
        title: 'August 2022',
        cardTitle: 'Genesis 2: Electric Boogaloo',
        cardDetailedText:
            'This website joined the technical revolution by being added to the magnificent world wide web.',
    },
    {
        title: 'May 2023',
        cardTitle: "Those who can't do, teach.",
        cardDetailedText:
            'Henrik became technical advisor for the startups Remote and Orbit, and found out that inherited legacy systems are a lot like inherited furniture (they have bugs that keep you up at night).',
    },
    {
        title: 'February 2025',
        cardTitle: 'The name is Rik, Henrik',
        cardDetailedText:
            "As lead Android developer at Skytale, Henrik built end-to-end encrypted messaging, calls and file sharing. He could tell you about it, but he'll have to.. you know..",
    },
    {
        title: 'February 2026',
        cardTitle: 'To The Moon',
        cardDetailedText: "Henrik joined Firi. If you can't beat them...",
    },
]

export type Project = {
    id: string
    // The company logo, shown on a tile. logoBg is the tile color for light-on-dark logos.
    image: string
    logoBg?: string
    company: string
    project: string
    role: string
    period: string
    text: string
    tags: string[]
    link?: { label: string; url: string }
    // A fixed-term engagement done at the same time as a full-time job.
    fixedTerm?: boolean
}

const tripletexTags = [
    'Java',
    'React',
    'TypeScript',
    'React Redux',
    'React Saga',
    'React Router',
    'MariaDB',
    'AWS',
    'SQL',
    'Grafana',
    'Prometheus',
    'Cypress',
    'Spring',
    'ORM',
    'Maven',
    'Docker',
    'Tomcat',
    'Webpack',
    'Vite',
    'Node.js',
    'npm',
    'Jenkins',
    'Kibana',
    'Sass',
    'JSP',
]

const tripletexBasic =
    'Tripletex is one of the leading accounting systems in Norway, and has been running for more than 20 years. ' +
    'I was part of the Piggy Bank Crew, the team responsible for banking and bank integrations, with a handful of developers, a QA and a UX designer. ' +
    'I was also a member of the Security Council, the Front-End Developer Council and the Social Committee.'

export const projects: Project[] = [
    {
        id: 'firi',
        image: firiLogo,
        company: 'Firi',
        project: 'Crypto Exchange',
        role: 'Senior backend developer',
        period: 'Feb 2026 - Present',
        text:
            'Firi is a Norwegian cryptocurrency exchange, registered with the Financial Supervisory Authority of Norway. ' +
            'As a senior backend developer, I work on the systems that let customers buy, sell and store crypto safely, ' +
            'and on the compliance systems behind them. ' +
            'Since I joined in February 2026, I have mainly worked on:\n\n' +
            '• Automated reporting of suspicious activity to the Norwegian authorities through Maskinporten, for both private and corporate customers, with statistics for the compliance team\n' +
            '• A case system for anti-money-laundering work, with tasks, escalation, handover, review by a second person and notifications\n' +
            '• Better anti-money-laundering checks, using device and login information, with fewer false alarms\n' +
            '• Automated customer due diligence, with recurring forms spread evenly over time and regular checks against the national population register\n' +
            '• A more robust card payment pipeline, with Kafka, stored webhooks and retries\n' +
            '• A second card payment provider, with 3-D Secure, fraud checks, chargeback alerts and settlement reports\n' +
            '• Staking: sanity checks on reward payouts, admin tools to run them, and validation of unstaking requests\n' +
            '• Support tools, such as one queue for all transfers, blockchain analysis of transactions, and withdrawing coins on behalf of a customer\n' +
            '• Shared Go libraries, including retries for unstable integrations and post-quantum key exchange between services',
        tags: [
            'Go',
            'gRPC',
            'Kafka',
            'PostgreSQL',
            'Terraform',
            'TypeScript',
            'React',
            'Backend',
            'Fintech',
            'Crypto',
            'KYC/AML',
            'Staking',
            'Internal tools',
        ],
        link: { label: 'firi.com', url: 'https://firi.com' },
    },
    {
        // The client is not named. The review was done under a confidentiality agreement.
        id: 'security-review',
        image: securityReviewLogo,
        company: 'Confidential client',
        project: 'Security Review of an Audit Platform',
        role: 'Independent security reviewer',
        period: 'Aug 2026 - Oct 2026',
        fixedTerm: true,
        text:
            'A fixed-term engagement: an independent security review of a web-based audit platform that is rented out to Norwegian audit firms. ' +
            'The platform is multi-tenant: each audit firm is a separate customer in the same system. ' +
            'It holds financial client data, audit documentation that the law requires the firms to keep, and personal data. ' +
            'The client wanted real security improvements, and documentation of an independent review that it can show to regulators and to its customers.\n\n' +
            'The review included:\n\n' +
            '• Isolation between customers, so that one audit firm can never read or change the data of another firm\n' +
            '• The role model, and whether a user can give more rights to themselves or to others\n' +
            '• Background jobs, file uploads and downloads, and search and export across customers\n' +
            '• The integrity of the audit documentation: an append-only audit log, user identity taken only from the signed-in session, and sign-off rules that cannot be bypassed\n' +
            '• Concurrent changes to the same documentation',
        tags: [
            'Security review',
            'Code review',
            'Multi-tenant SaaS',
            'Access control',
            'Audit trail',
            'TypeScript',
        ],
    },
    {
        id: 'skytale',
        image: skytaleLogo,
        logoBg: '#0b1e3a',
        company: 'Skytale',
        project: 'Secure Communication Platform',
        role: 'Lead Android developer',
        period: 'Feb 2025 - 2026',
        text:
            'Skytale is a secure, end-to-end encrypted communication platform for security-conscious organizations. ' +
            'As lead developer for the Android app, I implemented key features, such as:\n\n' +
            '• P2P encrypted audio and video calls using WebRTC\n' +
            '• P2P and group encrypted messaging using the Olm and Megolm encryption protocols\n' +
            '• P2P encrypted transfer of large files\n' +
            '• User onboarding and verification\n' +
            '• Data synchronization using SignalR',
        tags: [
            'Kotlin',
            'Android',
            'Jetpack Compose',
            'WebRTC',
            'Olm',
            'Megolm',
            'SignalR',
            'End-to-end encryption',
        ],
        link: { label: 'skytale.no', url: 'https://skytale.no' },
    },
    {
        id: 'orbit',
        image: orbitLogo,
        company: 'Remote & Orbit',
        project: 'Startup Tech Advisor',
        role: 'Technical advisor',
        period: 'May 2023 - 2025',
        text:
            'Remote and Orbit are two startups. ' +
            'As their key technical advisor, I was responsible for the deployment, monitoring, development and architecture of their systems. ' +
            'I modernized and deployed the inherited legacy systems, which span several technologies and applications.',
        tags: ['Architecture', 'DevOps', 'Monitoring', 'Legacy modernization'],
        link: { label: 'getorbit.com', url: 'https://www.getorbit.com' },
    },
    {
        id: 'payex',
        image: payexLogo,
        company: 'PayEx',
        project: 'Android Payment Terminal',
        role: 'Android developer, consultant',
        period: 'May 2022 - 2024',
        text:
            'PayEx is a leading Nordic payment provider, with complete payment solutions for stores and e-commerce. ' +
            'As an Android developer in a large agile team, I helped build a next-generation payment app for the PAX terminal family, ' +
            'used by major retailers such as Coop, Volvo and Reitan Retail. ' +
            'I led modernization efforts, implemented key features, built test tools, onboarded new team members and automated test procedures.',
        tags: [
            'Kotlin',
            'Android',
            'Jetpack Compose',
            'Dagger',
            'Mockito',
            'JUnit 4',
            'Gradle',
            'Agile',
            'Fintech',
            'Git',
            'Jira',
            'GitHub',
            'Nexo Acquirer',
            'Docker',
        ],
        link: { label: 'payex.no', url: 'https://payex.no/' },
    },
    {
        id: 'ztl',
        image: ztlLogo,
        company: 'ZTL Payment Solution',
        project: 'PSD2 B2B Payment Solution',
        role: 'Fullstack developer, consultant',
        period: 'Nov 2021 - May 2022',
        text:
            'ZTL Payment Solution is a fintech scale-up that uses the PSD2 APIs of banks to offer real-time payments and account services. ' +
            'As a full-stack developer in an agile team, I focused on the transaction reconciliation system, ' +
            'and helped build their REST API-based payment solution and internal management system. ' +
            'The payment solution was written in Kotlin with Ktor, JDBI and PostgreSQL, and hosted on Microsoft Azure. ' +
            'The management system used React and TypeScript.',
        tags: [
            'Kotlin',
            'React',
            'TypeScript',
            'Fintech',
            'Git',
            'Jira',
            'Bitbucket',
            'PSD2',
            'Open Banking',
            'ISO 20022',
            'New Relic',
            'Grafana',
            'PostgreSQL',
            'Microsoft Azure',
            'Ktor',
            'Docker',
            'Node.js',
            'npm',
            'Sass',
        ],
        link: { label: 'ztlpay.io', url: 'https://www.ztlpay.io/' },
    },
    {
        id: 'tripletex',
        image: tripletexLogo,
        company: 'Tripletex',
        project: 'Banking & Payments',
        role: 'Fullstack developer, team security lead, frontend lead',
        period: 'Oct 2020 - Nov 2021',
        text:
            tripletexBasic +
            '\n\nIncoming payments (Oct 2020 - Feb 2021)\n' +
            'My first project was to fetch, parse, post and reconcile incoming payments automatically. ' +
            'When the project was finished, customers received all the payments for their accounts automatically in their accounting systems, ' +
            'where each payment was closed against the correct invoice and reconciled against the corresponding bank statement entry.' +
            '\n\nTechnical debt (Feb 2021 - May 2021)\n' +
            'My second project was about paying down technical debt. ' +
            'When a system becomes as large, old and complex as that of Tripletex, technical debt accumulates and ' +
            'latency increases. By systematically analyzing the system in its multi-threaded setting, ' +
            'and exposing the bottlenecks that caused the most perceived latency, some modules became as ' +
            'much as 15 times more efficient.' +
            '\n\nSbanken integration (May 2021 - Nov 2021)\n' +
            'My last project was an integration with the PSD2 API of Sbanken. ' +
            'As a result, all customers with an account in Sbanken received all their account information and payments directly in ' +
            'Tripletex. This gave customers full control over their accounts, enabled automatic reconciliation and closing of invoices, and let them ' +
            'pay their invoices directly from Tripletex.',
        tags: [...tripletexTags, 'PSD2', 'Open Banking'],
        link: { label: 'tripletex.no', url: 'https://www.tripletex.no/' },
    },
    {
        id: 'uio-engineer',
        image: uioLogo,
        company: 'University of Oslo',
        project: 'IMS and ITS',
        role: 'Principal engineer',
        period: 'Aug 2018 - Jun 2020',
        text:
            'The University of Oslo is the oldest and largest university in Norway. ' +
            'Alongside my studies, I worked as a front-end developer on internal projects for system and user administration, ' +
            'maintenance of technical equipment and technical support.',
        tags: ['Frontend', 'Internal tools'],
    },
    {
        id: 'uio-msc',
        image: uioLogo,
        company: 'University of Oslo',
        project: 'MSc. Informatics',
        role: 'Researcher',
        period: 'Aug 2018 - Jun 2020',
        text:
            "For my Master's thesis, I formally verified parts of EVA, the official software that calculates the results of Norwegian elections. " +
            'With deductive verification and dynamic logic, I mathematically proved that core parts of the seat allocation match their specification, ' +
            'and that they can never fail to do so, no matter the input. ' +
            'The work was done on the real, Java-based system using JML and KeY, with guidance from the Reliable Systems group at the University of Oslo ' +
            'and the Formal Methods division at the University of Gothenburg. ' +
            'I graduated with a GPA of 3.6/4.',
        tags: [
            'Java',
            'JUnit 4',
            'JML',
            'KeY',
            'Deductive verification',
            'Formal methods',
            'Dynamic logic',
        ],
        link: {
            label: 'Read the thesis',
            url: 'https://www.mn.uio.no/ifi/english/research/groups/psy/completedmasters/2020/klev/',
        },
    },
]

export type BlogItemMetaData = {
    authorImage: string
    authorName: string
    // ISO date. 'YYYY-MM' shows only month and year.
    publishDate: string
}

export type BlogItem = {
    id: string
    // The wide format: the post page, the lead story and phone columns.
    image: string
    // The small format: the columns and the games box on wide screens.
    // Without it, those places use image.
    imageSmall?: string
    title: string
    subtitle: string
    // Markdown. In an app post, it is the text above the app.
    body: string
    meta: BlogItemMetaData
    // An app post shows this component after the body, and the blog list
    // labels the post "Interactive" instead of a read time.
    app?: LazyExoticComponent<ComponentType>
}

const verifyingEva = `In 2020 I finished my master's thesis at the University of Oslo: [Verifying EVA: Formal Verification of the Software Deciding Norwegian Governmental Elections](https://www.mn.uio.no/ifi/english/research/groups/psy/completedmasters/2020/klev/). It is 137 pages long, and took 5 years to create. This post is the short version, which explains it in 5 minutes.

## What is EVA?

EVA (Elektronisk Valgadministrasjon) is the system that municipalities and counties in Norway use to run elections. It holds the party lists and the electoral roll, it registers votes on election day, and it calculates the result. In other words: when the votes are counted, EVA decides who gets the seats.

If that calculation is wrong by a single seat, the consequences can be serious. So the question of my thesis was simple to ask and hard to answer: **can we prove that EVA calculates the seats correctly?**

## Why testing is not enough

Testing is the normal way to gain confidence in software. But as Dijkstra famously wrote:

> Program testing can be used to show the presence of bugs, but never to show their absence!

Tests check the inputs that you think of. Some bugs only appear for inputs that nobody thinks of. The thesis opens with a small example: a function that must always return false, but returns true for exactly one input, because of integer overflow. No reasonable test suite finds it.

Formal verification takes another approach. Instead of trying inputs, you write down exactly what the code must do (a *specification*), and then you prove mathematically that the code does it, for **every** possible input.

## The algorithm: Sainte-Laguë's modified method

Norway allocates seats with Sainte-Laguë's modified method. Each party's votes are divided by 1.4, 3, 5, 7 and so on. All these quotients are sorted, and the seats go to the highest quotients, one by one. On top of this, the seats at large (*utjevningsmandater*) are allocated to even out the result across the country.

This part of EVA, called EVA Resultat, was my verification target. It is written in Java, it runs in sequence and not distributed, and it uses standard libraries heavily, such as \`BigDecimal\` for exact arithmetic and \`Arrays.sort\` for ranking the quotients. That combination made it a good real-world case.

## How: JML and KeY

I used two tools:

- **JML (Java Modeling Language)**: you write contracts as comments on each method. A contract says what must be true before the method runs (preconditions), what must be true after (postconditions), and what stays true inside loops (loop invariants).
- **The KeY System**: a proof assistant that turns the Java code and its JML contracts into logical proof obligations, and then helps you prove them in a logic called Java Dynamic Logic.

Much of the work was not the proofs, but the specifications. A proof only shows that the code matches the specification. If the specification is wrong, the proof is worthless. Writing down exactly what "correct" means for an election law turned out to be a large part of the job.

## What I proved

- **The quotient classes** (\`Kvotient\` and \`PartiKvotient\`) were verified against their specifications with few changes to the source code. The only method that needed a different implementation was \`compareTo\`, which decides the order of the quotients. That order matters: if it is wrong, seats go to the wrong party.
- **The allocation of seats** was proven to conform to its specification.
- **The seats at large** were only partly verified, because of problems in KeY when creating objects from library stubs inside nested loops. I presented an alternative implementation with some verified properties, and a less formal argument that the method is correct.

Along the way I built reusable parts: stubs with contracts for common Java library methods such as \`arraycopy\` and \`sort\`, and loop invariants for common patterns. I also documented the bugs and glitches I found in KeY itself, so that the next person does not lose faith in a correct proof that the tool fails to close.

## A small finding about precision

EVA uses \`BigDecimal\` with 20 decimal places, so that two quotients only count as equal if they really are. But the Electoral Law already says what to do when quotients are equal: the seat goes to the party with the most votes. And in practice, 20 decimals are rarely needed. In the 2019 municipal election in Oslo, only one pair of quotients among the first 21 divisors could not be separated by the first decimal, and those were the 175th and 176th highest quotients, far below the 58 seats that were decided.

## What it took

The effort took about 6 to 9 person-months, done by someone (me) with intermediate knowledge of Java and logic, but no earlier experience with formal verification, JML, KeY or EVA. That is maybe the most useful result for others: formal verification of a real, running system is within reach, and it is not only for aviation or space.

## What is left

A program is not fully verified until all the code it depends on is verified too, including the Java libraries. The natural next steps are to verify those libraries, finish the seats-at-large proofs, and make tools like KeY support common data structures better. Standard JML could also learn some of the keywords that KeY adds.

## Why I still care

Elections depend on trust. As more of the process becomes digital, people need reasons to trust the software that counts their votes. A mathematical proof removes at least one reason for doubt. I still think about this thesis whenever I write code that handles money or other people's data: tests tell me what I checked, a specification tells me what I actually mean.

## Sources

- Henrik Torland Klev. [Verifying EVA: Formal Verification of the Software Deciding Norwegian Governmental Elections](https://www.mn.uio.no/ifi/english/research/groups/psy/completedmasters/2020/klev/) ([PDF](https://www.mn.uio.no/ifi/english/research/groups/psy/completedmasters/2020/klev/masterthesis-klev.pdf)). Master's thesis, University of Oslo, 2020.
- [The KeY Project](https://www.key-project.org/) and the [Java Modeling Language](https://en.wikipedia.org/wiki/Java_Modeling_Language).`

/*
const luckyStabs = `On 25 June 2026, the Norwegian Supreme Court set aside a conviction for attempted murder ([HR-2026-1432-A](https://www.domstol.no/no/hoyesterett/avgjorelser/avgjorelser-2026/hoyesterett---straff/HR-2026-1432-A/)). The court did not say that the accused was innocent. It said that the court of appeal had asked the wrong question, and had not explained its answer well enough for anyone to check it.

I am not a lawyer, but I do appreciate it when judges and lawyers must pretend to be philosophers.

## What happened

In February 2023, B came to an apartment in Oslo to pay a drug debt to A. The cash covered only a small part of the debt. B was hit, kicked and stabbed five times: once in the chest, twice in the stomach and twice in the thigh. The court of appeal found that A made four of the stabs, including the one in the chest.

The knife was a large kitchen knife with a blade of about 20 cm. The chest stab entered from the side, went about two centimetres in, and punctured a lung. According to the forensic expert, that injury alone could have killed B "after a relatively short time" without treatment. B survived partly because he got medical help fast, and partly because of where the blade happened to hit.

The district court and the court of appeal both convicted A of attempted murder. Together with the other counts, among them deprivation of liberty, a drug offence and drunk driving, the sentence was six and a half years in prison.

## What the law asks

Under § 22 of the Penal Code, intent has three forms: (a) purpose, (b) awareness that the act "certainly or most likely" fulfils the offence, or (c) seeing the outcome as possible and choosing to act anyway. This case was about letter b. So A must have been aware that B would most likely die. The court is precise about what is not enough: it is "not sufficient that the offender realised that the act was dangerous, that the victim could die, or that death was foreseeable".

Stabbings are often spontaneous, and the court of appeal found that A did not actively think about the risk of death. So the courts use a two-step test from earlier cases:

1. Is it common knowledge that a stab like this will most likely kill?
2. If so, is there anything to suggest that A, in this situation, did not have that knowledge?

The court of appeal answered the first step like this: it is common knowledge that a large kitchen knife stabbed with some force into the chest will most likely cause death. The Supreme Court said that this is the wrong level. The question is not about "a knife in the chest" in general. It is about this stab: from the side, about two centimetres deep, into a lung.

The court of appeal also did not consider the situation. The stabbing happened during debt collection, and B had still not paid. A dead debtor pays nothing, so B's death was not in A's interest. That does not rule out intent, but it is part of the picture of what A thought would happen.

Okay, yes: a dead debtor pays nothing. But the argument cuts both ways. In a drug-debt setting, reputation is the only way to collect. If one debtor can skip a payment without consequences, other debtors can stop respecting the collector too. So violence can serve A's interest, even when B's death does not. The goal can be to punish B and to warn everyone else, and then a serious risk of death is not something that A would necessarily avoid. This is my point, not the court's, but I found it interesting how the court didn't seem to even consider that
B's death could be in the interest of A.

![How the court decides what A knew: the two-step test, and where the court of appeal went wrong](${intentTestFlow})
*/
const luckyStabs = `
The Norwegian Supreme Court set aside a conviction for attempted murder, because a collector of drug-debt cannot reasonably understand that driving a kitchen knife into the chest might be fatal. I agree with the ruling, but it might be time to patch the “attempted murder”-concept.

In February 2023, Oslo set the stage for a Tarrantino-esque scene taken straight out of either a critically acclaimed 70s mobster movie, a Netflix-series idolising violent crimes committed by self-inserted characters, or a straight-to-streaming audiovisual slop-piece: a side character arrived at our protagonist's apartment, only to end up shot and stabbed five times as a figurative payment of their literal debt. Fortunately for both our protagonist and all other parties involved, as the figurative incarnation of storytelling would have it, the dice of fate landed the lucky side up and our side character survived. They survived partly by receiving emergency medical treatment, and partly because our protagonist, the debtor, had the luck of Darryl Baum. The first act was swiftly concluded shortly after. 

The second act opens up during the court proceedings where we again join our protagonist. During the proceedings, a forensic expert attested that one of the stabs received to the side of the chest could have been fatal “after a relatively short time”. The two first judicial instances, Tingretten and Lagmannsretten, relied heavily on this testimony when sentencing our anti-hero to 6.5 years in prison on an attempted murder charge. The court explained that it is “common knowledge” that a stab to the chest may kill a person. You’d think everyone above the age of 4 would agree, and that this would be the end of our fable tale. However, funnily enough, legal experts seem to somehow stop maturing at around 40 months post-partum, since the basis for sentencing has to endure public scrutiny to a level usually reserved for performers flashing their tit at the Super Bowl halftime show. Luckily for us, the dice of fate gave us another unforeseen roll, and we got ourselves a third act.

On 25 June 2026, the Norwegian Supreme Court set aside the conviction for attempted murder ([HR-2026-1432-A](https://www.domstol.no/no/hoyesterett/avgjorelser/avgjorelser-2026/hoyesterett---straff/HR-2026-1432-A/)). Their reasoning was that the previous judicial instances had asked the wrong question when basing their sentence. Under § 22 of the Penal Code, intent has three forms: (a) purpose, (b) awareness that the act "certainly or most likely" fulfills the offence, or (c) seeing the outcome as possible and choosing to act anyway. For this case, the middle part was what the court wanted to apply: the debtor, our protagonist, must have been aware that the debtee would most likely die by being repeatedly stabbed. However, the court is very precise about one specific detail: it is "not sufficient that the offender realised that the act was dangerous, that the victim could die, or that death was foreseeable". Therefore, the court applies a two-step test that was affirmed in earlier cases: (1) is it common knowledge that a stab like this will most likely kill, and (2) if so, is there anything to suggest that A, in this situation, did not have that knowledge? The court's answer to the first step was mentioned previously: it is common knowledge that a large kitchen knife stabbed with some force into the chest will most likely cause death. The Supreme Court in their decision concluded that this is the wrong level to think about things; the question cannot be about a general stab to the chest - it has to consider the specific stab in question. That is, they have to consider the known fatality of a stab to the side of the chest, about two centimetres deep, that pierced into a lung. 

Further, the Supreme Court agreed that the previous court didn’t really seem to bother with Question 2 as they didn’t take the situation of the first act into consideration when dishing out the sentence. On this point, quite contrary to how other directors would have handled this plotline, the Supreme Court concluded that it does not make sense for a debt collector to kill their indebted counterpart, because that would negatively impact their bottom line. Some might argue that this is lazy writing that invokes the perpetrator’s plot-armor, but it is in-fact quite unheard of in cinema for gangsters and mobsters to kill people that owe them money. But who knows - either our protagonist is as business-savvy as Jules Winnfield and Vincent Vega, or about as lucky as Jabba the Hutt. No matter the intention, our protagonist must have been successful in making their debtors prioritize repayment. I mean, who in their right would want to have an outstanding debt towards such a business venture? Well, come to think of it, no one right of mind would want to consider financing through shady, off-the-books enterprises. Right? If you go down this route, then before you know it you’ll end up with a morally reproachable mortgage from institutions that knowingly contribute to laundering money or manipulating markets ([cough](https://www.finanstilsynet.no/en/news-archive/news/2025/danske-bank-as-receives-a-violation-penalty-of--nok-50-million-for-market-manipulation/), [cough](https://www.justice.gov/archives/opa/pr/danske-bank-pleads-guilty-fraud-us-banks-multi-billion-dollar-scheme-access-us-financial), [cough](https://www.finanstilsynet.no/en/news-archive/inspection-reports/2021/inspection-report--dnb-bank-asa/), [cough](https://politi.dk/national-enhed-for-saerlig-kriminalitet/nyhedsliste/nordea-tiltalt-i-omfattende-hvidvasksag/2024/07/05), [cough](https://www.finanstilsynet.no/nyhetsarkiv/tilsynsrapporter/2025/tilsynsrapport-og-vedtak-om-overtredelsesgebyr---sparebank-1-ostlandet/), [cough](https://www.justice.gov/criminal/case/united-states-america-v-td-bank-na), [cough](https://www.fca.org.uk/news/press-releases/natwest-fined-264.8million-anti-money-laundering-failures)).

Circling back to the two-step test, the test is built around a "normally equipped person". The court presumes that the debtor knew what “everyone knows”, unless there are concrete signs that they did not. This seems to me like the implementation of a seemingly practical solution to a complex problem. A court must judge everyone fairly, and that means that you have to take into consideration the mental fortitude of all sorts of people. For instance, just last week I idly observed someone walk face-first into a stationary window, missing the automatic door by about 2 meters, and that person's right to be judged on their baseline must be as respected as the rights of someone who refused to buy airline stock in 2020. However, since the legislative branch cannot build a separate standard for each person, it starts from the average and adjusts on a case-by-case basis.
The judgment is honest about the risks of this. The court warns that the method can make the intent requirement "objective", so that the question becomes what a typical person would know, not what this person knew. It insists that common knowledge must be what people actually know, "and not what it ought to be". And it admits that the average is hard to find; both parties presented research on the outcome of stab wounds, and the court said that the research did not settle what is common knowledge either.
Further, the standard test can fail at both ends of the spectrum. Someone with reduced cognitive ability, in panic, or drunk may not inherit what the court labels common knowledge. Contrary, someone with medical training may know exactly how dangerous a stab is. If that is not common knowledge, the court needs separate proof of what this person knew, and if unable to present such proof, real intent can go unpunished.
In both directions, the more a case depends on what an average person knows, the less it depends on what this person knows. The Supreme Court gives a good control question: is there a realistic possibility that a normally equipped person would not understand that the stab would most likely kill? If yes, the presumption cannot carry a conviction.

This case demonstrates why the concept of “attempted murder” is so sloppily thrown into the judicial toolbox. In a not-so-distant alternate universe, the knife punctured the heart instead of the lung, the ambulance punctures rushing to the scene, the debtee dies, and the debtor gets unconditionally sentenced to murder. All this, just because the dice of fate landed on another face this time around. Similarly, there also exists a scenario where the debtor actually tried to kill the debtee, but he was just unsuccessful. The reward for failing? Less time in prison. I do understand that there are practical reasons for handing out a “reward” for not definitely killing someone that you have started killing, but it feels like there is some inherent mismatch between how the justice system so broadly favours intent instead of outcome, but in this case, they seemingly throw out intent because you failed to kill someone. My point is, two people can do exactly the same thing: one victim die, the other survive. The first attacker faces a murder charge. The second faces attempted murder. The law even allows a lower sentence for an attempt, even below the minimum sentence for murder (§ 80 b). The act and the state of mind can be identical. Only luck is different. This “moral luck” somehow feels just and concurrently unfair.

My own reading of this case is that our protagonist was aware their indebted side-character could die, and followed through with the stabbing anyway. That the debtee survived was more-so luck than a conscious choice. But under letter b, "could die" is exactly what the law says is not enough. This to me sounds closer to letter c: seeing death as possible and choosing to act anyway. The Supreme Court did not assess letter c, because the case was about letter b.

In practice, attempted murder bundles very different acts into one charge. You can miss a shot, be too weak to strangle, or stab impulsively during a debt dispute. In all cases, death came close, and that the prosecution believes that it can prove intent to kill. A better system would grade the act by the risk that the person knowingly created, not by where the blade happened to land. But the justice system cannot measure the risk that someone saw in their own head. The court has a few labels at their disposal: bodily harm, aggravated bodily harm (§ 274, up to 10 years in prison), attempted murder, and murder (§ 275, 8 to 21 years), and it must fit messy events into them. Attempted murder is the label for the space between "badly hurt" and "dead" when the prosecution thinks that the intent went all the way. The courts then use the sentence to adjust for everything that the label cannot express. This doesn't feel to me like the perfect way to enact justice, but a bit like democracy, a flawed system that works is often better than a perfect system that fails.

The Supreme Court set aside the conviction for attempted murder, the sentence for the deprivation of liberty, and the compensation for non-economic loss. It set the sentence for the drug and traffic counts to eight months in prison. The court of appeal must now assess the attempted murder count again. The debtor has not been acquitted.`

const readingBetweenTheDots = `In March 2026, the IMF published [High Debt, Hard Choices](https://www.imf.org/en/publications/fandd/issues/2026/03/high-debt-hard-choices-era-dabla-norris) by Era Dabla-Norris and Rodrigo Valdés. The article argues that high public debt forces governments into hard trade-offs, and that public trust decides whether citizens accept those trade-offs.

To support the point about trust, the article shows Chart 3. The chart splits survey respondents into two groups: people who trust the government, and people who do not. For each group, it shows the share who agree with four statements.

![Chart 3, Trust shifts optimism, from the IMF article High Debt, Hard Choices](${imfChart3})

*Chart 3 from High Debt, Hard Choices. Source: IMF, Finance & Development, March 2026.*

I've read the chart multiple times, but there is one thing I still don't understand - do these totals even make any sense?

## The problem with totals

Imagine a survey of 100 people. 75 say that they trust the government. 60 say that government policy will make them better off. From these two totals, you cannot tell how many of the 60 are among the 75. It could be all 60. It could be 35.

To split one answer by another, each person's answers must stay linked. You need the survey at the level of the individual respondent, not only the totals. So I went looking for that data.

## What the paper says

The source of the chart is a working paper by Francesco Bianchi, Era Dabla-Norris and Salma Khalid: [Perceptions of Public Debt and Policy Expectations: Evidence from Cross-Country Surveys](https://www.nber.org/papers/w34382) (NBER Working Paper 34382).

The paper answers my main question. YouGov ran the survey online in April and May 2024. After the authors removed speeders and people who failed attention checks, 27,202 respondents in 13 countries remained. Each respondent completed the full questionnaire, and the regressions in the paper use one row per respondent. So the data do exist at the individual level. Chart 3 is a cross-tabulation: sort the respondents by one answer, then count the other answers inside each group.

The trust question is Q9_2 in the questionnaire: *"The government can be trusted to do the right thing."* The scale has five steps from "Strongly agree" to "Strongly disagree", plus "Don't know". The note under Chart 3 says that neutral answers go into the "do not trust" group. So "do not trust" really means "does not say that they trust".

As far as I can match them, the four rows come from these questions:

- **Policies will stabilize or reduce the debt level:** Q30. The survey asked this question only to respondents who expected tax increases or spending cuts.
- **Policies will make the respondent better off:** Q31.
- **Debt is harmful for current and future taxpayers:** Q35_3 and Q35_4, answered "somewhat harmful" or "very harmful".

If that match is right, the first row has a smaller base than the other three. The chart does not show this.

What I could not find: the microdata, or a table with the numbers behind Chart 3. The paper does not say whether the data are public, so I could not reproduce the chart. I emailed Dr. Dabla-Norris to ask how the chart was made. I still have not yet received a response.

In the email, I also pointed out a small typo: one label in Chart 3 says "hamrful". In fairness, a chart about trust is hard to trust completely when a label is misspelled. However, I realise that pointing out typos is a dangerous hobby for anyone who writes a blog.

## Percent or percentage points?

The article says that respondents with more trust "are 20 percent more likely to believe that its policies will help stabilize or reduce public debt", and "17 percent more likely to expect a positive impact on their own welfare".

Now look at the chart. About 75 percent of the trusting group expect debt to stabilize or fall, against about 56 percent of the other group. That is a gap of about 20 percentage points. In relative terms, the trusting group is about a third more likely to hold this view.

For the second statement, the shares are about 23 and 6 percent. That is a gap of 17 percentage points. In relative terms, the trusting group is three to four times as likely to expect to be better off.

So "20 percent more likely" seems to mean 20 percentage points. The difference matters. "17 percent more likely" sounds like a small effect. "Almost four times as likely" does not.

## Correlation, not cause

Chart 3 shows raw shares. It does not control for anything. People who trust their government can differ from people who do not in many ways: country, age, income or political view. Each of these can also affect how they see debt.

The paper does control for such factors. In its regressions (Annex Table A.12), trust stays a strong and significant predictor after the authors add country and age fixed effects and the respondents' other beliefs. But those coefficients are in standard deviations of standardized outcomes, not in percent. You cannot read them as "20 percent" either.

Trust is also not randomized in the survey. The randomized experiment in the paper gives respondents information about debt. It does not change their trust. So the data show that trust and optimism go together. They do not show that more trust would make people more optimistic.

## The trust paradox

The bottom two rows interest me most. People who trust the government are *less* likely to say that the current debt level harms taxpayers: about 45 against 61 percent for current taxpayers, and about 50 against 63 percent for future taxpayers. For future taxpayers, the regressions in the paper point the same way.

The article argues that trust makes hard reforms possible. The chart suggests that trust can also make the problem look smaller. People who trust the government may accept reform, but they may also see less reason for it. The chart subtitle says that "concern about high debt remains broad across all groups". That is true, but on these two rows the gap goes the opposite way.

## What I take from this

- A chart that splits one answer by another needs linked data for each respondent. Totals are not enough.
- Read the note under the chart. Here, neutral answers count as distrust, and one row probably has a smaller base.
- "Percent more likely" and "percentage points more likely" are different claims. Check which one the numbers support.
- A difference between groups in a survey shows a correlation. To show a cause, you need an experiment.

If I get a reply, I will update this post.

## Sources

- Era Dabla-Norris and Rodrigo Valdés. [High Debt, Hard Choices](https://www.imf.org/en/publications/fandd/issues/2026/03/high-debt-hard-choices-era-dabla-norris). Finance & Development, IMF, March 2026.
- Francesco Bianchi, Era Dabla-Norris and Salma Khalid. [Perceptions of Public Debt and Policy Expectations: Evidence from Cross-Country Surveys](https://www.nber.org/papers/w34382). NBER Working Paper 34382, 2025.`

const knockingDownTheHouse = `Michael Owen once put the difference between attacking and defending like this:

> It's easier to defend, or spoil, than it is to create. If you asked me to build this house I wouldn't be able to do it. But give me a few weeks, I'd be able to knock it down.

It is a good line, and most people nod along to it. I think it is a drastic simplification, and the data we now have on how possessions actually end shows why.

The analogy smuggles in two assumptions. The first is that building is one event with a yes-or-no outcome: the house stands, or it does not. The second is that knocking it down is the same kind of event in reverse. Football satisfies neither.

## Take the claim at its word

"Easier" only means something if there is a contest with a winner. So let us build one. Every time a team gets the ball, the attack and the defence both have a job, and exactly one of them succeeds. If attacking really were the easier job, an attack ought to win that contest more often than not: at least half the time.

Two large datasets say what actually happens.

Maneiro and colleagues coded 2,324 attacking sequences from UEFA Euro 2020.

![Bar chart of where 2,324 attacking sequences ended at UEFA Euro 2020](${possessionOutcomes})

- 65 per cent broke down before the box,
- 21 per cent ended with the ball delivered into the box,
- 12 per cent ended in a shot,
- and 2 per cent ended in a goal.

Taha and Orlov did the same kind of exercise on 128 matches from the 2018 and 2022 men's World Cups: 22,661 possessions and 370,319 events. Of those possessions, 2,878 ended in a shot (12.7 per cent), and 372 of those shots were goals (12.9 per cent). That is 1.6 per cent of possessions ending in a goal.

Two tournaments, two coding schemes, nearly the same answer: about one attack in eight reaches a shot, and about one in fifty reaches a goal.

Take that seriously inside the boolean framing and defending does not merely have the easier job. It wins 98 times out of 100. Owen's builder-and-wrecker picture undersells his own case by a factor of about twenty-five.

That is the problem, because nobody believes the conclusion. If defending were fifty times easier than attacking, every match would finish goalless and defenders would be the cheapest players in the squad. Owen scored plenty of goals past defenders who, on this reading, had a trivially easy afternoon. The model that produces the 98 per cent is the same model that produces the absurdity. The contest is not a coin flip that defending happens to tip, so "which side has it easier" is not a question you can settle in that form.

Notice also what the ladder of outcomes does to the *attacking* half of the analogy. An attack is not a house that stands or falls. It is a sequence that can die in midfield, reach the box, produce a shot, or produce a goal, and those are four different amounts of building. Taha and Orlov add a fifth dimension: they score each possession for directness, the ratio between the straight-line distance to goal and the distance the ball actually travelled, and directness on its own predicts goals (their coefficient is 1.009, p < 0.0001). The same attack, played more directly, is a different attack.

## Defending is not boolean either

This is the half of the analogy that breaks first, and Opta's own data model is the evidence.

Opta needs two units to describe a passage of play, not one. A **sequence** is "a passage of play that belongs to one team and is ended by a defensive action, a stoppage in play or a shot". A **possession** is "one or more sequences in a row belonging to the same team", and it "is ended by the opposition gaining control of the ball".

Read those two definitions next to each other. A defensive action can end a sequence without ending the possession. Block a cross and watch it run out for a corner, and you have done exactly that: the sequence is over, the possession is not, and the attacking team restarts closer to your goal than where they began. That event is neither "the defence held" nor "the defence failed". If a single boolean were enough, Opta would not need the second unit.

The vocabulary underneath tells the same story. Opta distinguishes:

- a **tackle**, "awarded if a player connects with the ball in a legal, ground-level challenge and successfully takes the ball away";
- an **interception**, "where a player reads an opponent's pass and intercepts the ball by moving into the line of the intended pass";
- a **clearance**, "a defensive action when a player attempts to get the ball away from a dangerous zone on the pitch with no immediate target";
- a **recovery**, "where a player recovers the ball in a situation where neither team has possession";
- and a **blocked shot**, "an attempt on target that is blocked by an outfield player, where other defenders or a goalkeeper are behind the blocker".

An interception leaves you on the ball and facing forward. A tackle leaves you on the ball. A clearance leaves nobody on the ball, by design: "no immediate target" is the definition admitting that you have solved this second and bought the next one. A block leaves a loose ball that can fall anywhere. Calling all five "successful defending" throws away most of what happened.

Blocks are worth a number. In the 2023/24 Premier League, roughly 2,960 shots were blocked, about 28 per cent of the 10,481 shots taken. Liverpool had 222 of their own 790 shots blocked, Arsenal 217 of 656, Manchester City 209 of 694. (StatMuse labels that column SH-BLK without saying which direction it points. It tracks shots taken almost exactly, top to bottom, so these are shots by the team that were blocked, not blocks made by it.) More than a quarter of all attempts in a Premier League season die on a defender's shin, and every one of them is an outcome the boolean has no name for.

Then there is the direction the analogy never considers: defending produces attacks. Opta counts **high turnovers**, "possessions that start in open play and begin 40 metres or less from the opponent's goal". Liverpool recorded 406 of them in 2019/20. The Analyst also picks out Wilfried Ndidi, a defensive midfielder, for the 17 possessions he won that went on to end in a shot. On the house analogy, the wrecking ball is not supposed to lay bricks.

## The units do not even agree

Maneiro's study puts a team at about 72 attacks per match. Taha and Orlov's 22,661 possessions across 128 matches works out to roughly 89 per team per match. Neither is wrong. They are counting different things, because "an attack" is a modelling choice rather than a fact on the pitch.

That matters for the original claim. To say that one job is easier than the other, you need a shared unit to divide by. Football does not have one.

## What the analogy does get right

There is something true in it, and it is worth separating out. Spoiling is cheaper *per action*. The Analyst breaks down an Arsenal goal that took nearly 22 seconds, 6 players, 5 passes and 142 metres of ball travel to advance 72 metres upfield. A clearance that ends it takes a second and one player.

But cost per action is not difficulty of the job. The defender pays that second about 72 times a match, and has to be right every time, against an opponent who only has to be right once. The builder gets one house and a few weeks. The wrecker gets a new house every forty seconds, and loses the argument the first time he is late.

## What I take from this

- The quote models football as one binary event. It is a ladder of outcomes on both sides: midfield, box, shot, goal for the attack; tackle, interception, clearance, block, corner conceded for the defence.
- Tested on its own terms, the quote is not slightly wrong. It is wrong by a factor of twenty-five. An attack scores about 2 per cent of the time, not 50.
- A conclusion that strong that nobody accepts is a sign that the model, not the number, is broken.
- When a data provider needs two units where you assumed one, that is the shape of your simplification showing up in someone else's schema.
- Check which way a column points before you quote it. A leaderboard that correlates perfectly with shots taken is not measuring defending.

## Sources

- Rubén Maneiro, Jose Luis Arroyo-del Bosque, Alfonso Amatria-Jiménez and Antonio Iván-Baragaño. [Relationship between possession initiation type and offensive effectiveness in UEFA Euro 2020 football](https://revista-apunts.com/en/relationship-between-possession-initiation-type-and-offensive-effectiveness-in-uefa-euro-2020-football-an-observational-study/). Apunts Educación Física y Deportes 162, 2025.
- Tim Taha and Ilya Orlov. [More direct attacks increase likelihood of goals in 2018- and 2022-Men's World Cup Soccer Finals](https://journals.plos.org/plosone/article?id=10.1371%2Fjournal.pone.0314630). PLOS ONE, March 2025.
- The Analyst. [Sequences and possessions in football](https://theanalyst.com/articles/possessions-and-sequences-in-football).
- The Analyst. [Opta football stats definitions](https://theanalyst.com/articles/opta-football-stats-definitions).
- StatMuse. [Most shots blocked, 2023/24 Premier League teams](https://www.statmuse.com/fc/ask?q=most%20shots%20blocked%2023%2F24%20premier%20league%20teams).`

export const blogItems: BlogItem[] = [
    {
        id: 'julequiz',
        image: julequizRace,
        title: 'Julequiz',
        subtitle: '',
        body: '',
        app: lazy(() => import('../apps/JulequizApp')),
        meta: {
            authorImage: defaultAuthor,
            authorName: 'Henrik Klev',
            publishDate: '2026-12-16',
        },
    },
    {
        id: 'ski-jumper',
        image: skiJumperCover,
        title: 'Ski jumper',
        subtitle: '',
        body: '',
        app: lazy(() => import('../apps/SkiJumperApp')),
        meta: {
            authorImage: defaultAuthor,
            authorName: 'Henrik Klev',
            publishDate: '2026-09-29',
        },
    },
    {
        id: 'lucky-stabs',
        image: intentTestFlow,
        title: 'Many Men (Wish Death)',
        subtitle:
            'Do you believe that a stab to the chest with a knife might be fatal? Apparently, the Norwegian Supreme Court believes you’re too dumb to know what. They agreed that one cannot reasonably know that thrusting a knife into a person might kill them. This sounds incredibly dumb, but I, somehow, completely agree.',
        body: luckyStabs,
        meta: {
            authorImage: defaultAuthor,
            authorName: 'Henrik Klev',
            publishDate: '2026-09-23',
        },
    },
    {
        id: 'cells',
        // The Worker draws the current grid (worker/snapshot.ts).
        image: '/api/cells.svg',
        title: 'Cells',
        subtitle: '',
        body: '',
        app: lazy(() => import('../apps/CellsApp')),
        meta: {
            authorImage: defaultAuthor,
            authorName: 'Henrik Klev',
            publishDate: '2026-07-03',
        },
    },
    {
        id: 'reading-between-the-dots',
        image: imfChart3,
        title: 'Reading between the dots',
        subtitle:
            'An IMF chart compares people who trust their government with people who do not. I wanted to know how you build a chart like that from a survey. Here is what I found.',
        body: readingBetweenTheDots,
        meta: {
            authorImage: defaultAuthor,
            authorName: 'Henrik Klev',
            publishDate: '2026-04-02',
        },
    },
    {
        id: 'knocking-down-the-house',
        image: possessionOutcomes,
        title: 'Knocking down the house',
        subtitle:
            'Michael Owen says it is easier to defend than to create. Taken literally the claim is off by a factor of twenty-five, and neither job is the yes-or-no event the analogy needs.',
        body: knockingDownTheHouse,
        meta: {
            authorImage: defaultAuthor,
            authorName: 'Henrik Klev',
            publishDate: '2025-11-28',
        },
    },
    {
        id: 'verifying-eva',
        image: uioWide,
        imageSmall: uioSeal,
        title: 'Proving an election correct',
        subtitle:
            'How I used formal methods to prove that parts of EVA, the software that decides Norwegian elections, calculate the seats correctly.',
        body: verifyingEva,
        meta: {
            authorImage: defaultAuthor,
            authorName: 'Henrik Klev',
            publishDate: '2024-01-29',
        },
    },
    {
        id: 'create-a-website',
        image: webDevCover,
        title: 'George Orwell, Günter Schabowski and Piczo.com ',
        subtitle: `When I was in middle school, everyone had their own little digital playground: a hosted website with glowy art and edgy memes. These days, everything is corporate and generated; everything single-page applications with neutral tones, perfect fonts, none of the personalisation. I think we should bring back personality.`,
        body: `When I was in middle school, everyone had their own little digital playground: a hosted website with glowy art and edgy memes. These days, everything is corporate and generated; everything single-page applications with neutral tones, perfect fonts, none of the personalisation. I think we should bring back personality.

In November 2012, millions (maybe) of users lost their digital orphanage for good as piczo.com shut down. Those of you slightly older, or younger, than me will likely never have heard of piczo.com before. Piczo was a simple drag-and-drop HTML-CSS renderer, where everyone could create an account to get their own personal website and domain. Most of us used this to host a single HTML-page, propped full of glowy widgets, pixelated screenshots of memes, copyrighted photographs of Steven Gerrard and Zayn, and blog-entries that, if not lost to time, could be used by friends and foes as cringe-inducing weapons that could, literally, body you. However, for our generation, it was more than that. It was our way of expressing personality and individuality. Our digitalized version of the poster-riddled bedroom walls the generation before us had, and a less life-haunting version of the social media that the current generation, begrudgingly, live in. Oh man, it was great. It was great, ugly, clumsy, cringy, flawed, awkward, crude, raw. And real. And free. It was free. Not as in monetary, but as in freedom. Full creative freedom. We could explore the new world, explore ourselves and others, with this creative outlet where we could, very importantly, be non-judgementally cringe. A middle-school student will be bullied for wearing a slightly off-color t-shirt, or holding the pen “wierd”, but in the online space, nobody cared. It’s a shame it's gone. It’s a shame the rest of you missed it.

Personalized websites still exist. And they are, at least in my line of work, very common. But the reason they exist changed sometime.  Somewhere along the way, that changed. Maybe it happened gradually, maybe it happened overnight. I’m not entirely sure. But the glowy text faded to monochrome, Steven Gerrard gave way to project summaries, and the personal feeling was shoved off the sidewalk by capitalism to let pre-insanity Linked-In lunatics charge fist-first into the vanity-fueled circlejerk-pile of marketing middle managers getting off to the idea of going viral with their “I missed out on the birth of my first child today to close a deal selling seltzer to cats. This is what it taught me about B2B-sales”-post. Personal websites are now a sales-tool. An apparatus that recruiters can be mildly impressed about, though not impressed by the website itself, but impressed by the candidates willingness to part in the business-social play by pretending that they care more about shareholder value than the well-being of themselves and their loved ones. It is not too wild to claim that the growing Serverance-correlative separation of personalities between work and private, carved cleaner than the muddy detachment of Church and State, has made its way into the digital world. One of the last frontiers of humanity is less human than ever. With this there seems to be an correlative rise in spookiness to expressing your non-conforming sides in the business-world. That is, unless your adopted personality coincidentally radiates social capital. Websites must be professional, not personal, and so must you. The passionate socialist must drink champagne at product-launch events, the communist pigs must be indistinguishable from humans at synergy-connecting sales pitches, and the socially liberal fiscal-conservative must hand over their souls to Raytheon. The business world is a socially acceptable Anthrocon, where the suits just look different, and the dual persona enables a different form of degeneracy: dilution of empathy in one persona, with protection of innocence in the other.

However, it doesn’t have to be like this. The Berlin-esque wall between private and business has been put up, and what goes up, must come down. Perhaps all that is needed to test the fragility of the metaphorical wall is a Schabowski-level catalyst. Perhaps, as in middle school, there can be a separation between the physical and digital world, where you can physically conform, and be digitally free. Perhaps personalized websites can be that catalyst. And like a modern day Martin Luther (you can pick either one for this to work), or, more fittingly, Brian in _Brian Writes a Bestseller_, someone has to lay the intellectual foundation that social revisions can be built on. This website is a foundation that I’ve built. I’ve built the foundation, so it's up to others to build the change. 
`,
        meta: {
            authorImage: defaultAuthor,
            authorName: 'Henrik Klev',
            publishDate: '2026-10-09',
        },
    },
].sort((a, b) => b.meta.publishDate.localeCompare(a.meta.publishDate))

export type ResumeEntry = {
    period: string
    title: string
    place: string
    text?: string
    link?: { label: string; url: string }
}

export const experience: ResumeEntry[] = [
    {
        period: '2026 - Present',
        title: 'Senior Backend Developer',
        place: 'Firi · Oslo',
    },
    {
        period: 'Aug - Oct 2026',
        title: 'Independent Security Reviewer',
        place: 'Confidential client · Fixed-term engagement',
        text: 'Scoped security review of a multi-tenant audit platform, covering tenant isolation, access control and the integrity of the audit trail.',
    },
    {
        period: '2025 - 2026',
        title: 'Lead Android Developer',
        place: 'Skytale · Oslo / Remote',
        text: 'End-to-end encrypted calls, messaging and file sharing with WebRTC, Olm, Megolm and SignalR.',
    },
    {
        period: '2023 - 2025',
        title: 'Technical Advisor',
        place: 'remote.no & getorbit.com · Remote',
        text: 'Deployment, monitoring, development and architecture. Modernized inherited legacy systems.',
    },
    {
        period: '2022 - 2024',
        title: 'Android Developer, Consultant',
        place: 'PayEx · Oslo',
        text: 'Next-generation payment app for the PAX terminal family. Led modernization, test tools and test automation.',
    },
    {
        period: '2021 - 2022',
        title: 'Developer, Consultant',
        place: 'ZTL Payment Solutions · Oslo',
        text: 'Transaction reconciliation, PSD2, Open Banking and REST APIs at a fintech scale-up.',
    },
    {
        period: '2020 - 2021',
        title: 'Full-Stack Developer',
        place: 'Tripletex · Oslo',
        text: 'Digital payments, bank agreements, customer onboarding and bank reconciliation.',
    },
    {
        period: '2018 - 2020',
        title: 'Principal Engineer',
        place: 'University of Oslo · Oslo',
        text: 'Front-end developer for internal tools for system and user administration.',
    },
]

export const education: ResumeEntry[] = [
    {
        period: '2018 - 2020',
        title: 'MSc. Informatics',
        place: 'University of Oslo',
        text: 'Programming and System Architecture: Software. GPA 3.6/4.',
        link: {
            label: 'Thesis: Verifying EVA',
            url: 'https://www.mn.uio.no/ifi/english/research/groups/psy/completedmasters/2020/klev/',
        },
    },
    {
        period: '2015 - 2018',
        title: 'BSc. Informatics',
        place: 'University of Oslo',
        text: 'Nanoelectronics.',
    },
    {
        period: '2011 - 2014',
        title: 'High School',
        place: 'Mandal VGS · Mandal',
    },
]

export const spokenLanguages = ['Norwegian', 'English']

export const favoriteLanguages = ['Kotlin', 'TypeScript', 'Java', 'Go']
