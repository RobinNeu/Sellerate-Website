import { GlassPanel } from '../GlassPanel/GlassPanel'
import { blogPosts } from '../../lib/blogData'
import '../BlogSection/BlogSection.css' // Reuse the premium styles for the full page
import './BlogPage.css'
import { useEffect } from 'react'

export const BlogPage = () => {
    useEffect(() => {
        window.scrollTo(0, 0)
    }, [])

    return (
        <div className="blog-page-container">
            <section className="blog-section" id="blog">
                <div className="section-header">
                    <h2 className="section-title">Insights & Blog</h2>
                    <p className="section-subtitle">Alle Strategien für den B2B-Vertrieb an einem Ort</p>
                </div>

                <div className="blog-grid">
                    {blogPosts.map((post, index) => (
                        <a
                            key={index}
                            href={post.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="blog-card-link"
                        >
                            <GlassPanel className="blog-card">
                                <div className="blog-card-image-container">
                                    <img
                                        src={post.image}
                                        alt={post.title}
                                        className="blog-card-image"
                                        loading="lazy"
                                    />
                                    <span className="blog-card-badge">{post.badge}</span>
                                </div>
                                <div className="blog-card-content">
                                    <h3 className="blog-card-title">{post.title}</h3>
                                    <p className="blog-card-summary">{post.summary}</p>
                                    <div className="blog-card-footer">
                                        <span className="read-more">Weiterlesen</span>
                                        <svg
                                            className="read-more-icon"
                                            width="20"
                                            height="20"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <line x1="5" y1="12" x2="19" y2="12"></line>
                                            <polyline points="12 5 19 12 12 19"></polyline>
                                        </svg>
                                    </div>
                                </div>
                            </GlassPanel>
                        </a>
                    ))}
                </div>
            </section>
        </div>
    )
}
