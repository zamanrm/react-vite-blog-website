import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ErrorState, LoadingState } from '../components/RequestState.jsx'
import { categories } from '../data/categories.js'

const POSTS_URL = 'https://jsonplaceholder.typicode.com/posts'

function PostDetails() {
  const { id } = useParams()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function loadPost() {
      setLoading(true)
      setError(false)
      setPost(null)

      try {
        const response = await fetch(`${POSTS_URL}/${id}`, { signal: controller.signal })
        if (!response.ok) {
          throw new Error(`Post request failed with status ${response.status}`)
        }

        const data = await response.json()
        if (!data || typeof data.title !== 'string' || typeof data.body !== 'string') {
          throw new Error('Post response did not contain a valid story')
        }

        setPost(data)
      } catch (requestError) {
        if (requestError.name !== 'AbortError') {
          console.error(`Unable to load blog post ${id}:`, requestError)
          setError(true)
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadPost()
    return () => controller.abort()
  }, [attempt, id])

  const category = post ? categories[(post.id - 1) % categories.length] : categories[0]
  const readingMinutes = post ? Math.max(1, Math.ceil(post.body.split(/\s+/).length / 200)) : 1

  return (
    <main className="flex-1">
      <div className="mx-auto w-full max-w-7xl px-5 pb-20 pt-8 sm:px-8 sm:pb-28 sm:pt-12 lg:px-12">
        <Link className="inline-flex items-center gap-2 text-sm font-semibold text-stone-500 transition hover:text-emerald-900" to="/#stories">
          <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 20 20">
            <path d="M15.8 10H4.2m4.8 4.8L4.2 10 9 5.2" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
          </svg>
          All stories
        </Link>

        {loading ? (
          <LoadingState label="Loading story" />
        ) : error ? (
          <ErrorState onRetry={() => setAttempt((current) => current + 1)} />
        ) : post ? (
          <article className="mx-auto max-w-4xl pt-10 sm:pt-14">
            <div className={`relative mb-9 flex min-h-52 items-end overflow-hidden rounded-[1.75rem] p-7 sm:mb-12 sm:min-h-72 sm:p-12 ${category.background}`}>
              <span aria-hidden="true" className={`absolute -right-8 -top-20 h-72 w-72 rounded-full opacity-30 ${category.accent}`} />
              <span aria-hidden="true" className={`absolute -bottom-36 right-1/4 h-72 w-72 rounded-full opacity-30 ${category.accent}`} />
              <div className="relative">
                <span className={`inline-flex rounded-full bg-white/65 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] ${category.color}`}>
                  {category.name}
                </span>
                <p className={`mt-4 text-sm font-medium ${category.color}`}>Story {String(post.id).padStart(2, '0')}</p>
              </div>
              <span className="absolute bottom-4 right-6 font-display text-[7rem] font-semibold leading-none tracking-[-0.1em] text-white/45 sm:bottom-5 sm:right-10 sm:text-[10rem]">
                {String(post.id).padStart(2, '0')}
              </span>
            </div>

            <div className="mx-auto max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-800">A bloom journal</p>
              <h1 className="mt-4 font-display text-[2.6rem] font-semibold leading-[1.08] tracking-[-0.065em] text-stone-950 sm:text-5xl lg:text-6xl">
                {post.title}
              </h1>
              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-stone-200 pb-7 text-sm text-stone-500">
                <span>Contributor {post.userId}</span>
                <span aria-hidden="true" className="h-1 w-1 rounded-full bg-stone-300" />
                <span>{readingMinutes} min read</span>
              </div>
              <div className="prose-story mt-8 text-lg leading-8 text-stone-700 sm:mt-10 sm:text-xl sm:leading-9">
                {post.body.split('\n').filter(Boolean).map((paragraph, index) => (
                  <p key={`${post.id}-${index}`}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-12 border-t border-stone-200 pt-7 sm:mt-16">
                <Link className="button-primary" to="/#stories">
                  Discover more stories
                  <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 20 20">
                    <path d="M4.2 10h11.6m-4.8-4.8 4.8 4.8-4.8 4.8" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
                  </svg>
                </Link>
              </div>
            </div>
          </article>
        ) : null}
      </div>
    </main>
  )
}

export default PostDetails
