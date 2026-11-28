import { Link } from 'react-router-dom'

function BrandMark() {
  return (
    <svg aria-hidden="true" className="h-8 w-8" fill="none" viewBox="0 0 32 32">
      <rect fill="#1C4B3B" height="32" rx="11" width="32" />
      <path
        d="M22.8 9.2c-7.5.2-12.1 3.2-12.1 8.5 0 3 2 5.2 4.7 5.2 5.3 0 7.7-6.1 7.4-13.7Z"
        fill="#F3C77B"
      />
      <path d="M10.8 23.2c2.2-3.8 5-6.2 8.7-8.3" stroke="#1C4B3B" strokeLinecap="round" strokeWidth="1.5" />
    </svg>
  )
}

function Header() {
  return (
    <header className="border-b border-stone-200/80 bg-[#fbfaf7]">
      <div className="mx-auto flex h-[76px] w-full max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link aria-label="Bloom home" className="group flex items-center gap-2.5" to="/">
          <BrandMark />
          <span className="font-display text-[1.65rem] font-semibold tracking-[-0.06em] text-stone-900">
            bloom<span className="text-emerald-800">.</span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="flex items-center gap-5 sm:gap-9">
          <a className="text-sm font-medium text-stone-600 transition hover:text-emerald-900" href="/#stories">
            Stories
          </a>
          <a className="hidden text-sm font-medium text-stone-600 transition hover:text-emerald-900 sm:inline" href="/#about">
            About
          </a>
          <a className="rounded-full bg-emerald-900 px-4 py-2.5 text-xs font-semibold tracking-wide text-white transition hover:bg-emerald-800 sm:px-5 sm:text-sm" href="/#stories">
            Explore stories
          </a>
        </nav>
      </div>
    </header>
  )
}

export default Header
