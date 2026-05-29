import Link from 'next/link'
import { getAllPosts } from '@/lib/posts'

export default function HomePage() {
  const posts = getAllPosts()

  return (
    <div className="container">
      <section className="hero">
        <h1>Exploring Portland&apos;s Food Scene</h1>
        <p className="subtitle">
          AI-generated reviews, recommendations, and hidden gems — published daily.
        </p>
        <p className="meta">
          <Link href="/about">About this site</Link>
        </p>
      </section>

      <h2 style={{ marginBottom: '1.5rem', fontSize: '1.4rem', fontWeight: 700 }}>
        Latest Posts
      </h2>

      {posts.length === 0 ? (
        <p style={{ color: 'var(--text-muted)' }}>
          No posts yet. Check back soon!
        </p>
      ) : (
        <ul className="postList">
          {posts.map((post) => (
            <li key={post.slug} className="postCard">
              <h2>
                <Link href={`/posts/${post.slug}`}>{post.title}</Link>
              </h2>
              <p className="postExcerpt">{post.excerpt}</p>
              <div className="postMeta">
                <time dateTime={post.date}>
                  {new Date(post.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </time>
                {post.tags.length > 0 && (
                  <div className="tags">
                    {post.tags.map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
