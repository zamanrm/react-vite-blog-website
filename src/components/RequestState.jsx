export function LoadingState({ label = 'Loading stories' }) {
  return (
    <div aria-live="polite" className="flex min-h-56 flex-col items-center justify-center gap-4 py-12" role="status">
      <span className="h-9 w-9 animate-spin rounded-full border-[3px] border-emerald-900/15 border-t-emerald-900" />
      <p className="text-sm font-medium text-stone-500">{label}...</p>
    </div>
  )
}

export function ErrorState({ onRetry }) {
  return (
    <div aria-live="assertive" className="mx-auto flex min-h-56 max-w-lg flex-col items-center justify-center py-12 text-center" role="alert">
      <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-rose-50 text-rose-700">
        <svg aria-hidden="true" className="h-6 w-6" fill="none" viewBox="0 0 24 24">
          <path d="M12 8v4m0 4h.01M10.3 3.9 2.8 17a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3l-7.5-13a2 2 0 0 0-3.4-.1Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" />
        </svg>
      </span>
      <h2 className="font-display text-xl font-semibold text-stone-900">We couldn&apos;t load the stories.</h2>
      <p className="mt-2 text-sm leading-6 text-stone-500">Check your connection and give it another try.</p>
      <button className="button-primary mt-5" onClick={onRetry} type="button">
        Try again
      </button>
    </div>
  )
}
