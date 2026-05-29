import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

export interface Post {
  slug: string
  title: string
  date: string
  tags: string[]
  author: string
  content: string
  excerpt: string
}

const postsDir = path.join(process.cwd(), 'content', 'posts')

export function getAllPosts(): Post[] {
  if (!fs.existsSync(postsDir)) return []

  const files = fs.readdirSync(postsDir)

  const posts = files
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const slug = f.replace(/\.md$/, '')
      const raw = fs.readFileSync(path.join(postsDir, f), 'utf-8')
      const { data, content } = matter(raw)

      const excerpt =
        content
          .replace(/^# .+\n?/, '')
          .trim()
          .slice(0, 200)
          .replace(/\n/g, ' ') + '...'

      return {
        slug,
        title: data.title || slug,
        date: data.date ? new Date(data.date).toISOString() : '',
        tags: data.tags || [],
        author: data.author || 'AI Food Agent',
        content,
        excerpt,
      } as Post
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  return posts
}

export function getPostBySlug(slug: string): Post | null {
  const posts = getAllPosts()
  return posts.find((p) => p.slug === slug) || null
}

export function getAllTags(): string[] {
  const posts = getAllPosts()
  const tagSet = new Set<string>()
  posts.forEach((p) => p.tags.forEach((t) => tagSet.add(t)))
  return Array.from(tagSet).sort()
}
