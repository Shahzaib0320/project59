import { blogPosts } from '../../../data/blogData'
import { notFound } from 'next/navigation'

type Props = {
  params: { slug: string }
}

const BlogPost = ({ params }: Props) => {
  const post = blogPosts.find((p) => p.slug === params.slug)

  if (!post) return notFound()

  return (
    <div className="max-w-2xl mx-auto py-16 px-4">
      <h1 className="text-3xl font-bold mb-2">{post.title}</h1>
      <p className="text-gray-500 text-sm mb-6">{post.date}</p>
      <p className="text-lg leading-relaxed">{post.content}</p>
    </div>
  )
}

export default BlogPost
