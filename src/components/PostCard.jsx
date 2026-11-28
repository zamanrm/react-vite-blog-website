import { Link } from 'react-router-dom'
import { categories } from '../data/categories.js'

function PostCard({ post }) {
  const category = categories[(post.id - 1) % categories.length]
  const storyNumber = String(post.id).padStart(2, '0')

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.35rem] border border-stone-200/80 bg-white transition duration-300 hover:-translate-y-1 hover:border-stone-300 hover:shadow-[0_20px_55px_-35px_rgba(28,52,44,0.35)]">
      <div className={`relative flex h-48 items-end overflow-hidden ${category.background} p-6 sm:h-52`}>
        <span className={`absolute -right-4 -top-12 h-44 w-44 rounded-full ${category.accent} opacity-25 blur-[1px] transition duration-500 group-hover:scale-110`} />
        <span className={`absolute -bottom-16 right-16 h-36 w-36 rounded-full ${category.accent} opacity-35`} />
        <span className="absolute right-6 top-5 font-display text-6xl font-semibold tracking-[-0.08em] text-white/60">
          {storyNumber}
        </span>
        <div className="relative flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-current opacity-60" />
          <span className={`text-xs font-semibold uppercase tracking-[0.15em] ${category.color}`}>
            {category.name}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="mb-3 text-xs font-medium text-stone-400">Story {storyNumber}</p>
        <h2 className="font-display text-[1.35rem] font-semibold leading-snug tracking-[-0.035em] text-stone-900">
          {post.title}
        </h2>
        <p className="mt-3 line-clamp-3 text-sm leading-6 text-stone-600">{post.body}</p>
        <Link
          aria-label={`Details for: ${post.title}`}
          className="mt-6 inline-flex min-h-10 items-center gap-2 self-start rounded-full bg-emerald-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-800"
          to={`/posts/${post.id}`}
        >
          Details
          <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 20 20">
            <path d="M4.2 10h11.6m-4.8-4.8 4.8 4.8-4.8 4.8" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
          </svg>
        </Link>
      </div>
    </article>
  )
}

export default PostCard
