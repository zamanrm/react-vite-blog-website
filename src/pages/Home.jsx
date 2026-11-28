import { useEffect, useMemo, useState } from 'react'
import PostCard from '../components/PostCard.jsx'
import { ErrorState, LoadingState } from '../components/RequestState.jsx'

const POSTS_URL = 'https://jsonplaceholder.typicode.com/posts'

function SearchIcon() {
  return (
    <svg aria-hidden="true" className="h-5 w-5 shrink-0 text-stone-400" fill="none" viewBox="0 0 24 24">
      <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.7" />
      <path d="m16 16 4.2 4.2" stroke="currentColor" strokeLinecap="round" strokeWidth="1.7" />
    </svg>
  )
}

function Home() {
  const [posts, setPosts] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function loadPosts() {
      setLoading(true)
      setError(false)

      try {
        const response = await fetch(POSTS_URL, { signal: controller.signal })
        if (!response.ok) {
          throw new Error(`Posts request failed with status ${response.status}`)
        }

        const data = await response.json()
        if (!Array.isArray(data)) {
          throw new Error('Posts response was not a list')
        }

        setPosts(data)
      } catch (requestError) {
        if (requestError.name !== 'AbortError') {
          console.error('Unable to load blog posts:', requestError)
          setError(true)
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadPosts()
    return () => controller.abort()
  }, [attempt])

  const filteredPosts = useMemo(() => {
    const query = search.trim().toLowerCase()
    if (!query) return posts

    return posts.filter(
      (post) =>
        post.title.toLowerCase().includes(query) ||
        post.body.toLowerCase().includes(query),
    )
  }, [posts, search])

  return (
    <main>
      <section className="relative overflow-hidden bg-[#f2f0e9]">
        <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-48 h-[34rem] w-[34rem] rounded-full border border-emerald-900/10 sm:right-[-5rem] sm:top-[-20rem]" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-32 h-[26rem] w-[26rem] rounded-full border border-emerald-900/10 sm:right-[-1rem] sm:top-[-14rem]" />
        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 sm:py-20 md:grid-cols-[1.2fr_0.8fr] md:gap-8 md:py-24 lg:px-12 lg:py-28">
          <div className="max-w-3xl">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-900/15 bg-white/60 px-3.5 py-2 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-emerald-900">
              <span className="h-1.5 w-1.5 rounded-full bg-[#d49a4e]" />
              A journal for curious minds
            </p>
            <h1 className="font-display max-w-3xl text-[3.55rem] font-medium leading-[0.99] tracking-[-0.075em] text-[#21372e] sm:text-7xl lg:text-[5.5rem]">
              Stories that make
              <br />
              <span className="font-editorial italic text-emerald-800">room to think.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-stone-600 sm:text-lg sm:leading-8">
              Fresh perspectives, small discoveries, and thoughtful reads for wherever your curiosity takes you.
            </p>
            <a className="button-primary mt-8" href="#stories">
              Find your next read
              <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 20 20">
                <path d="M10 4.2v11.6m-4.8-4.8 4.8 4.8 4.8-4.8" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
              </svg>
            </a>
          </div>

          <div aria-label="A quiet moment with a book and a cup of tea" className="relative mx-auto hidden h-[19rem] w-full max-w-[25rem] md:block lg:h-[22rem]" role="img">
            <div className="absolute inset-x-7 bottom-2 top-7 rotate-[-5deg] rounded-[2rem] bg-[#d6b879]" />
            <div className="absolute inset-x-4 bottom-5 top-3 rotate-[3deg] rounded-[2rem] bg-[#9aaf9e]" />
            <div className="absolute inset-0 overflow-hidden rounded-[2rem] border border-white/60 bg-[#dfe8df] shadow-[0_25px_60px_-30px_rgba(28,52,44,0.4)]">
              <div className="absolute -right-8 -top-10 h-48 w-48 rounded-full bg-[#f5d894]" />
              <div className="absolute -bottom-16 -left-10 h-64 w-64 rounded-full bg-[#77917c]" />
              <div className="absolute bottom-8 left-9 right-9 top-9 rotate-[-7deg] rounded-[1.4rem] border border-white/50 bg-[#f8f4e8] p-6 shadow-xl">
                <span className="block h-2 w-10 rounded-full bg-[#d5a75d]" />
                <span className="mt-8 block font-editorial text-[2rem] italic leading-tight text-[#315344]">The art of<br />noticing.</span>
                <span className="mt-5 block h-1 w-20 rounded-full bg-[#b8c5b7]" />
                <span className="mt-2 block h-1 w-28 rounded-full bg-[#d9dfd4]" />
              </div>
              <div className="absolute bottom-8 right-7 flex h-14 w-14 items-center justify-center rounded-full bg-[#c9815e] shadow-lg">
                <span className="h-9 w-9 rounded-full border-[3px] border-[#f2d9bf]" />
              </div>
              <div className="absolute right-5 top-6 flex h-10 w-10 items-center justify-center rounded-full bg-white/75 text-lg text-[#b77d37]">✳</div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-5 pb-20 pt-14 sm:px-8 sm:pb-24 sm:pt-20 lg:px-12" id="stories">
        <div className="mb-8 flex flex-col gap-5 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-800">The collection</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.055em] text-stone-900 sm:text-4xl">
              Stories to settle into
            </h2>
          </div>
          <label className="flex w-full items-center gap-3 rounded-full border border-stone-200 bg-white px-4 py-3 transition focus-within:border-emerald-800 focus-within:ring-4 focus-within:ring-emerald-900/5 sm:max-w-xs">
            <SearchIcon />
            <span className="sr-only">Search stories</span>
            <input
              className="min-w-0 flex-1 bg-transparent text-sm text-stone-800 outline-none placeholder:text-stone-400"
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search stories..."
              type="search"
              value={search}
            />
            {search && (
              <button
                aria-label="Clear search"
                className="text-xs font-medium text-stone-500 hover:text-stone-900"
                onClick={() => setSearch('')}
                type="button"
              >
                Clear
              </button>
            )}
          </label>
        </div>

        {loading ? (
          <LoadingState />
        ) : error ? (
          <ErrorState onRetry={() => setAttempt((current) => current + 1)} />
        ) : filteredPosts.length > 0 ? (
          <>
            <p aria-live="polite" className="mb-5 text-sm text-stone-500">
              {search ? `${filteredPosts.length} ${filteredPosts.length === 1 ? 'story' : 'stories'} found` : `${posts.length} stories to explore`}
            </p>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </>
        ) : (
          <div className="rounded-3xl border border-dashed border-stone-300 bg-stone-50 px-6 py-16 text-center">
            <p className="font-display text-xl font-semibold text-stone-800">No stories found</p>
            <p className="mt-2 text-sm text-stone-500">Try another title or keyword.</p>
          </div>
        )}
      </section>
    </main>
  )
}

export default Home
