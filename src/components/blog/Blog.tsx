import type { BlogData } from '../../types/types';
import Icon from '../icons/Icon';
import './Blog.css';

const dateFormat = new Intl.DateTimeFormat('en-CA', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

export default function Blog({ data }: { data: BlogData }) {
    return (
        <section id="blog" aria-labelledby="blog-title">
            <div className="section-container">
                <div className="section-head">
                    <span className="section-kicker">04 / From Pixelmoose</span>
                    <h2 className="section-title" id="blog-title">Stories behind <span>the work</span></h2>
                    <p className="blog-intro">I write about the people I build for, the problems we run into, and how the software comes together.</p>
                    <a className="blog-all" href="https://pixelmoose.ca/blog/" target="_blank" rel="noopener noreferrer">All posts on Pixelmoose <Icon name="arrow-right" /></a>
                </div>
                <div className="blog-grid">
                    {data.posts.slice(0, 3).map((post) => (
                        <article className="blog-post" key={post.url}>
                            <a href={post.url} target="_blank" rel="noopener noreferrer" className="blog-post-link">
                                <img src={post.image} alt="" width={800} height={500} loading="lazy" decoding="async" />
                                <div className="blog-post-meta"><time dateTime={post.date}>{dateFormat.format(new Date(`${post.date}T00:00:00Z`))}</time><span>{post.readingTime}</span></div>
                                <h3>{post.title}</h3>
                                <p>{post.excerpt}</p>
                                <span className="blog-read">Read on Pixelmoose <Icon name="arrow-right" /></span>
                            </a>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
