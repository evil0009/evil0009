import Head from 'next/head'
import Link from 'next/link'
import Layout from '../../components/Layout'
import type { GetStaticPaths, GetStaticProps } from 'next'
import type { PostData } from '../../lib/posts'
import { getPostData, getSortedPostsData } from '../../lib/posts'

interface PostProps {
  post: PostData
}

export default function Post({ post }: PostProps) {
  return (
    <Layout title={`${post.title} - My Blog`}>
      <Head>
        <meta name="description" content={post.excerpt} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.excerpt} />
        <meta property="og:type" content="article" />
        <meta name="author" content={post.author} />
      </Head>

      <article className="max-w-3xl mx-auto">
        {/* Post Header */}
        <header className="mb-8">
          <div className="flex items-center text-sm text-slate-500 mb-4">
            <time dateTime={post.date}>{post.formattedDate}</time>
            <span className="mx-2">•</span>
            <span>{post.readingTime} min read</span>
            <span className="mx-2">•</span>
            <span>By {post.author}</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 leading-tight">
            {post.title}
          </h1>
          
          <p className="text-xl text-slate-600 leading-relaxed">
            {post.excerpt}
          </p>
          
          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-6">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        </header>

        {/* Post Content */}
        <div className="prose prose-slate max-w-none">
          <div 
            className="blog-content"
            dangerouslySetInnerHTML={{ __html: post.contentHtml }}
          />
        </div>

        {/* Post Footer */}
        <footer className="mt-12 pt-8 border-t border-slate-200">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div className="mb-4 sm:mb-0">
              <p className="text-slate-600">
                Written by <span className="font-medium text-slate-900">{post.author}</span>
              </p>
              <p className="text-sm text-slate-500">
                Published on {post.formattedDate}
              </p>
            </div>
            
            <div className="flex space-x-4">
              <button className="flex items-center space-x-2 text-slate-600 hover:text-blue-600 transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                </svg>
                <span>Share</span>
              </button>
              
              <button className="flex items-center space-x-2 text-slate-600 hover:text-blue-600 transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                <span>Like</span>
              </button>
            </div>
          </div>
          
          {/* Back to Home */}
          <div className="mt-8">
            <Link 
              href="/"
              className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium transition-colors"
            >
              <svg className="mr-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Home
            </Link>
          </div>
        </footer>
      </article>
    </Layout>
  )
}

export const getStaticPaths: GetStaticPaths = async () => {
  const posts = await getSortedPostsData()
  const paths = posts.map((post) => ({
    params: { id: post.id }
  }))
  
  return { paths, fallback: false }
}

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const post = await getPostData(params?.id as string)
  
  if (!post) {
    return { notFound: true }
  }
  
  return {
    props: {
      post
    }
  }
}