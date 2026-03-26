import { Link } from 'react-router-dom'
import { GlassPanel } from '../GlassPanel/GlassPanel'
import { blogPosts } from '../../lib/blogData'
import './BlogPreview.css'

export const BlogPreview = () => {
    // Show only the first 3 posts
    const previewPosts = blogPosts.slice(0, 3)

    return (
        <section className="blog-preview-section" id="blog-preview">
            <div className="section-header blog-preview-header">
                <h2 className="section-title">Blog und Ressourcen</h2>
                <Link to="/blog" className="view-all-link">Alle Blogartikel anzeigen</Link>
            </div>

            <div className="blog-preview-grid">
                {previewPosts.map((post, index) => (
                    <GlassPanel key={index} className="blog-preview-card">
                        {post.image && (
                            <div className="blog-preview-card-img-wrap">
                                <img
                                    src={post.image}
                                    alt={post.title}
                                    className="blog-preview-card-img"
                                    loading="lazy"
                                />
                            </div>
                        )}
                        <div className="blog-preview-card-body">
                            <span className="blog-preview-badge">{post.badge}</span>
                            <h3 className="blog-preview-title">{post.title}</h3>
                            <p className="blog-preview-text">{post.summary}</p>

                            <div className="blog-preview-footer">
                                <div className="blog-preview-author">
                                    <img
                                        className="blog-preview-author-avatar"
                                        src={post.authorImage}
                                        alt={post.authorName}
                                        loading="lazy"
                                    />
                                    <span className="blog-preview-author-name">{post.authorName}</span>
                                </div>
                                <a href={post.link} target="_blank" rel="noopener noreferrer" className="blog-preview-link">
                                    Lesen
                                </a>
                            </div>
                        </div>
                    </GlassPanel>
                ))}
            </div>
        </section>
    )
}
