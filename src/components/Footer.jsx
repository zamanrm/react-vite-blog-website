import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="mt-auto bg-[#1c342c] text-stone-200" id="about">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-8 lg:px-12">
        <div>
          <Link className="font-display text-2xl font-semibold tracking-[-0.05em] text-white" to="/">
            bloom<span className="text-[#f3c77b]">.</span>
          </Link>
          <p className="mt-2 max-w-sm text-sm leading-6 text-stone-300">
            A little space for curious minds, thoughtful ideas, and stories worth sharing.
          </p>
        </div>
        <p className="text-xs tracking-wide text-stone-400">
          Made for curious minds <span aria-hidden="true">·</span> Stories powered by JSONPlaceholder
        </p>
      </div>
    </footer>
  )
}

export default Footer
