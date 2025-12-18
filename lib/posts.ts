import { remark } from 'remark'
import html from 'remark-html'

export interface PostData {
  id: string
  title: string
  date: string
  formattedDate: string
  excerpt: string
  contentHtml: string
  readingTime: string
  author: string
  tags: string[]
}

interface Post {
  id: string
  title: string
  date: string
  excerpt: string
  content: string
  author: string
  tags: string[]
}

const posts: Post[] = [
  {
    id: "getting-started-nextjs",
    title: "Getting Started with Next.js 14",
    date: "2024-12-18",
    excerpt: "Learn how to build modern web applications with Next.js 14's powerful features including the App Router, Server Components, and improved developer experience.",
    content: `# Getting Started with Next.js 14

Next.js 14 represents a significant milestone in React framework development, bringing exciting new features and improvements that make building modern web applications even more efficient.

## What's New in Next.js 14?

### App Router
The App Router has matured significantly, providing a more intuitive way to organize your application's structure. Server Components are now the default, enabling better performance and reduced client-side JavaScript.

### Server Actions
Server Actions allow you to run server code directly from your components without creating API routes. This simplifies the process of handling form submissions and data mutations.

### Performance Improvements
With Turbopack integration and various optimizations, Next.js 14 offers faster development and build times.

## Getting Started

To create a new Next.js 14 project:

\`\`\`bash
npx create-next-app@latest my-app --typescript --tailwind --eslint
\`\`\`

## Key Concepts

### Server Components vs Client Components
Understanding the difference between Server and Client Components is crucial for building efficient applications.

### Data Fetching
Next.js 14 provides multiple ways to fetch data, including:
- Server Components with direct database access
- Client Components with fetch API
- Streaming for improved perceived performance

## Conclusion

Next.js 14 offers a compelling development experience with significant performance improvements. Whether you're building a simple blog or a complex application, Next.js 14 provides the tools you need to succeed.`,
    author: "Alex Johnson",
    tags: ["Next.js", "React", "Web Development", "Tutorial"]
  },
  {
    id: "typescript-best-practices",
    title: "TypeScript Best Practices for 2024",
    date: "2024-12-15",
    excerpt: "Discover the latest TypeScript patterns and best practices that will help you write more maintainable and type-safe code in your projects.",
    content: `# TypeScript Best Practices for 2024

TypeScript has become the go-to choice for large-scale JavaScript applications. Here are the best practices that will help you write better TypeScript code in 2024.

## 1. Use Strict Mode

Always enable strict mode in your \`tsconfig.json\`:

\`\`\`json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true
  }
}
\`\`\`

## 2. Leverage Utility Types

TypeScript provides powerful utility types that can simplify your code:

\`\`\`typescript
// Instead of this
interface User {
  id: string;
  name: string;
  email: string;
}

type UserUpdate = Partial<User>;

// Use this
type UserUpdate = Pick<User, 'name' | 'email'>;
\`\`\`

## 3. Prefer Union Types over Any

\`\`\`typescript
// Bad
function process(data: any) {
  return data.property;
}

// Good
function process(data: string | number | boolean) {
  return data;
}
\`\`\`

## 4. Use Discriminated Unions

Create more type-safe code with discriminated unions:

\`\`\`typescript
type Result = 
  | { type: 'success'; data: string }
  | { type: 'error'; message: string };
\`\`\`

## Conclusion

Following these TypeScript best practices will help you build more robust and maintainable applications. Remember, TypeScript is not just about catching errors—it's about creating self-documenting, type-safe code that scales.`,
    author: "Sarah Chen",
    tags: ["TypeScript", "JavaScript", "Best Practices", "Programming"]
  },
  {
    id: "tailwind-css-guide",
    title: "Mastering Tailwind CSS: A Complete Guide",
    date: "2024-12-12",
    excerpt: "Everything you need to know about Tailwind CSS utility classes, responsive design, and creating beautiful designs efficiently.",
    content: `# Mastering Tailwind CSS: A Complete Guide

Tailwind CSS has revolutionized the way we approach CSS by providing a utility-first methodology that makes styling faster and more maintainable.

## What is Utility-First CSS?

Instead of writing custom CSS classes, utility-first CSS provides pre-built utility classes that you can combine directly in your HTML/JSX.

## Getting Started

Install Tailwind CSS:

\`\`\`bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
\`\`\`

Configure your \`tailwind.config.js\`:

\`\`\`javascript
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {},
  },
  plugins: [],
}
\`\`\`

## Key Features

### 1. Responsive Design

Use responsive prefixes to create mobile-first designs:

\`\`\`html
<div className="text-sm md:text-base lg:text-lg">
  Responsive text
</div>
\`\`\`

### 2. State Variants

Style elements based on their state:

\`\`\`html
<button className="bg-blue-500 hover:bg-blue-700 focus:ring-2 focus:ring-blue-500">
  Button
</button>
\`\`\`

### 3. Dark Mode Support

Enable dark mode with a simple configuration:

\`\`\`javascript
module.exports = {
  darkMode: 'class',
  // ...
}
\`\`\`

## Best Practices

### 1. Component Abstraction
Extract complex combinations into reusable components:

\`\`\`jsx
const Button = ({ children, variant = 'primary' }) => (
  <button className={\`px-4 py-2 rounded font-medium \${
    variant === 'primary' 
      ? 'bg-blue-500 text-white hover:bg-blue-600'
      : 'bg-gray-200 text-gray-900 hover:bg-gray-300'
  }\`}>
    {children}
  </button>
);
\`\`\`

### 2. Consistent Spacing
Use Tailwind's spacing scale for consistent layouts:

\`\`\`html
<div className="p-4 m-2 space-y-4">
  <!-- Consistent spacing -->
</div>
\`\`\`

## Conclusion

Tailwind CSS is a powerful tool that can significantly improve your development workflow. With practice, you'll find it creates cleaner, more maintainable stylesheets.`,
    author: "Mike Rodriguez",
    tags: ["CSS", "Tailwind", "Design", "Frontend"]
  }
]

function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

function calculateReadingTime(content: string): string {
  const wordsPerMinute = 200
  const wordCount = content.split(/\s+/).length
  const readingTime = Math.ceil(wordCount / wordsPerMinute)
  return readingTime.toString()
}

export async function getSortedPostsData(): Promise<PostData[]> {
  const processedPosts = await Promise.all(
    posts.map(async (post) => {
      const processedContent = await remark()
        .use(html, { sanitize: false })
        .process(post.content)
      const contentHtml = processedContent.toString()
      
      return {
        ...post,
        formattedDate: formatDate(post.date),
        readingTime: calculateReadingTime(post.content),
        contentHtml
      }
    })
  )
  
  return processedPosts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export async function getPostData(id: string): Promise<PostData | null> {
  const post = posts.find(post => post.id === id)
  
  if (!post) return null
  
  const processedContent = await remark()
    .use(html, { sanitize: false })
    .process(post.content)
  const contentHtml = processedContent.toString()
  
  return {
    ...post,
    formattedDate: formatDate(post.date),
    readingTime: calculateReadingTime(post.content),
    contentHtml
  }
}