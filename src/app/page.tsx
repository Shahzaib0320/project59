import Link from 'next/link'
import { blogPosts } from '../data/blogData'

const Home = () => {
  return (
    <div className="max-w-3xl mx-auto py-16 px-4">
      <h1 className="text-4xl font-bold mb-8 text-center">Tech Blog</h1>
      <ul className="space-y-6">
        {blogPosts.map((post) => (
          <li key={post.slug} className="border-b pb-4">
            <Link href={`/blog/${post.slug}`}>
              <h2 className="text-2xl font-semibold text-indigo-600 hover:underline">{post.title}</h2>
              <p className="text-gray-500 text-sm">{post.date}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Home
