import { useParams, Link } from 'react-router-dom'
import { useEffect } from 'react'
import { blogPosts } from '../../lib/blogData'
import { blogContent } from '../../lib/blogContent'
import { GlassPanel } from '../GlassPanel/GlassPanel'
import { GoArrowLeft } from 'react-icons/go'
import './BlogPostPage.css'

export const BlogPostPage = () => {
    const { slug } = useParams<{ slug: string }>()
    const post = blogPosts.find((p) => p.slug === slug)

    useEffect(() => {
        window.scrollTo(0, 0)
    }, [slug])

    if (!post) {
        return (
            <div className="blog-post-not-found">
                <GlassPanel className="not-found-panel">
                    <h2>Beitrag nicht gefunden</h2>
                    <p>Der gesuchte Blogartikel existiert leider nicht.</p>
                    <Link to="/blog" className="back-link">
                        <GoArrowLeft /> Zur Übersicht
                    </Link>
                </GlassPanel>
            </div>
        )
    }

    return (
        <div className="blog-post-page">
            <div className="blog-post-hero" style={{ backgroundImage: `url(${post.image})` }}>
                <div className="hero-overlay" />
                <div className="hero-content">
                    <Link to="/blog" className="back-button">
                        <GoArrowLeft /> Zurück zum Blog
                    </Link>
                    <span className="post-badge">{post.badge}</span>
                    <h1 className="post-title">{post.title}</h1>
                    <div className="post-meta">
                        <img src={post.authorImage} alt={post.authorName} className="author-image" />
                        <span className="author-name">{post.authorName}</span>
                    </div>
                </div>
            </div>

            <div className="blog-post-content-container">
                <GlassPanel className="blog-post-main-content">
                    <div className="post-summary">
                        {post.summary}
                    </div>
                    
                    {/* Content will be rendered here. For now, we'll use a placeholder or dangerouslySetInnerHTML */}
                    <div className="post-body" dangerouslySetInnerHTML={{ __html: blogContent[slug || ''] || post.content || '<p>Inhalt wird geladen...</p>' }} />
                </GlassPanel>

                <aside className="blog-post-sidebar">
                    <GlassPanel className="sidebar-card">
                        <h3>Interesse an {post.badge}?</h3>
                        <p>Lass uns darüber sprechen, wie wir dich im Bereich {post.badge} unterstützen können.</p>
                        <Link to="/beratung" className="sidebar-cta">
                            Jetzt Erstgespräch vereinbaren
                        </Link>
                    </GlassPanel>
                    
                    <div className="related-posts">
                        <h3>Weitere Artikel</h3>
                        {blogPosts
                            .filter(p => p.slug !== slug)
                            .slice(0, 3)
                            .map(p => (
                                <Link key={p.slug} to={`/blog/${p.slug}`} className="related-post-card">
                                    <img src={p.image} alt={p.title} />
                                    <div>
                                        <h4>{p.title}</h4>
                                        <span>{p.badge}</span>
                                    </div>
                                </Link>
                            ))}
                    </div>
                </aside>
            </div>
        </div>
    )
}
