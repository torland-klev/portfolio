import styles from './blog.module.scss'
import { BlogItemMetaData, blogItems } from './items'
import { formatDate } from './blogFormat'
import { usePageTitle, useResolvedTheme } from '../../hooks'
import Newspaper from './blog/Newspaper'
import TekstTv from './blog/TekstTv'

// Each theme has its own layout: a newspaper in light mode, and a Tekst-TV page in dark mode.
export default function BlogPage() {
    usePageTitle('Blog')
    const theme = useResolvedTheme()

    return theme === 'dark' ? (
        <TekstTv posts={blogItems} />
    ) : (
        <Newspaper posts={blogItems} />
    )
}

export function BlogMetaData({ data }: { data: BlogItemMetaData }) {
    return (
        <div className={styles.blogMeta}>
            <img
                src={data.authorImage}
                alt=""
                className={styles.blogMetaImage}
            />
            <div className={styles.blogMetaText}>
                {data.authorName} <br />
                <time dateTime={data.publishDate}>
                    {formatDate(data.publishDate)}
                </time>
            </div>
        </div>
    )
}
