import Link from 'next/link';
import { HiArrowRight } from 'react-icons/hi2';
import { getAllPosts } from '@/utils/posts';
import styles from './Home.module.css';

export default function HomeLatestBlogs() {
    const articles = getAllPosts()
        .filter((post) => post.date && post.title)
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .slice(0, 3);

    return (
        <section className={styles.section} aria-labelledby="blog-heading">
            <div className={styles.blogHeading}>
                <h2 id="blog-heading">Uit de KapperAI-blog</h2>
                <Link className={styles.textLink} href="/blog">
                    Naar de blog <HiArrowRight aria-hidden="true" />
                </Link>
            </div>
            <ul className={styles.articles}>
                {articles.map((article) => (
                    <li key={article.slug}>
                        <Link href={`/blog/${article.slug}`}>
                            {article.title} <HiArrowRight aria-hidden="true" />
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    );
}
