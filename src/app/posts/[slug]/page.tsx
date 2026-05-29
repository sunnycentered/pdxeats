import { notFound } from 'next/navigation'
import Link from 'next/link'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { getAllPosts, getPostBySlug } from '@/lib/posts'
import type { Metadata } from 'next'

interface Props {
  params: { slug: string }
}

export async function generateStaticParams() {
  const posts = getAllPosts()
  return posts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPostBySlug(params.slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.excerpt,
  }
}

export default function PostPage({ params }: Props) {
  const post = getPostBySlug(params.slug)
  if (!post) notFound()

  const allPosts = getAllPosts()
  const currIdx = allPosts.findIndex((p) => p.slug === post.slug)
  const prev = currIdx > 0 ? allPosts[currIdx - 1] : null
  const next = currIdx < allPosts.length - 1 ? allPosts[currIdx + 1] : null

  return (
    <div className="container">
      <article className="post">
        <header className="postHeader">
          <h1 className="postTitle">{post.title}</h1>
          <div className="postMeta">
            <time dateTime={post.date}>
              {new Date(post.date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </time>
            <span>{post.author}</span>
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
        </header>

        <div className="postBody">
          <Markdown remarkPlugins={[remarkGfm]}>{post.content}</Markdown>
        </div>

        <nav className="postNav">
          {prev ? (
            <Link href={`/posts/${prev.slug}`}>&larr; {prev.title}</Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link href={`/posts/${next.slug}`}>{next.title} &rarr;</Link>
          ) : (
            <span />
          )}
        </nav>
      </article>
    </div>
  )
}
