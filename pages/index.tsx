import Head from 'next/head'
import Link from 'next/link'
import Layout from '../components/Layout'
import { getSortedPostsData } from '../lib/posts'
import type { GetStaticProps } from 'next'
import type { PostData } from '../lib/posts'

interface HomeProps {
  allPostsData: PostData[]
}

export default function Home({ allPostsData }: HomeProps) {
  return (
    <Layout title="My Blog - Home">
      <Head>
        <meta name="description" content="Welcome to my blog - sharing thoughts on web development, technology, and more" />
      </Head>

      <div className="space-y-8">
        {/* Hero Section */}
        <div className="text-center py-12">
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-4">
            Welcome to My Blog
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Sharing insights on web development, modern technology, and best practices.
            Join me on this journey of continuous learning and exploration.
          </p>
        </div>

        {/* Blog Posts Section */}
        <div className="border-t border-slate-200 pt-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
            Latest Posts
          </h2>
          
          <div className="grid gap-8 md:grid-cols-2">
            {allPostsData.map((post) => (
              <article key={post.id} className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow">
                <div className="p-6">
                  <div className="flex items-center text-sm text-slate-500 mb-3">
                    <time dateTime={post.date}>{post.formattedDate}</time>
                    <span className="mx-2">•</span>
                    <span>{post.readingTime} min read</span>
                  </div>
                  
                  <h3 className="text-xl font-semibold text-slate-900 mb-3">
                    <Link 
                      href={`/posts/${post.id}`}
                      className="hover:text-blue-600 transition-colors"
                    >
                      {post.title}
                    </Link>
                  </h3>
                  
                  <p className="text-slate-600 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <Link 
                    href={`/posts/${post.id}`}
                    className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium transition-colors"
                  >
                    Read more
                    <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center py-12 bg-white rounded-lg border border-slate-200">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">
            Stay Updated
          </h2>
          <p className="text-slate-600 mb-6 max-w-md mx-auto">
            Subscribe to get notified about new posts and the latest updates.
          </p>
          <div className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-medium">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export const getStaticProps: GetStaticProps = async () => {
  const allPostsData = await getSortedPostsData()
  return {
    props: {
      allPostsData
    }
  }
}