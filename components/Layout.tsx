import Head from 'next/head'
import Link from 'next/link'
import type { ReactNode } from 'react'

interface LayoutProps {
  children: ReactNode
  title?: string
}

const Layout = ({ children, title = 'My Blog' }: LayoutProps) => {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content="A modern blog built with Next.js" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content="A modern blog built with Next.js, TypeScript, and Tailwind CSS" />
        <meta property="og:type" content="website" />
      </Head>
      
      <div className="min-h-screen bg-slate-50">
        {/* Navigation */}
        <nav className="bg-white shadow-sm border-b border-slate-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex items-center">
                <Link href="/" className="text-xl font-bold text-slate-800 hover:text-blue-600 transition-colors">
                  My Blog
                </Link>
              </div>
              
              <div className="flex items-center space-x-8">
                <Link href="/" className="text-slate-600 hover:text-slate-900 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                  Home
                </Link>
                <Link href="/about" className="text-slate-600 hover:text-slate-900 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                  About
                </Link>
              </div>
            </div>
          </div>
        </nav>

        {/* Main content */}
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-white border-t border-slate-200 mt-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center">
              <p className="text-slate-600 text-sm">
                © 2024 My Blog. Built with Next.js, TypeScript, and Tailwind CSS.
              </p>
              <p className="text-slate-500 text-xs mt-2">
                A clean, modern blog demo that's easy to extend.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}

export default Layout