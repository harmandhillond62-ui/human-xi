import { Link } from 'react-router'

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" aria-label="Humanix Store home" className="inline-flex min-h-11 items-center gap-2.5 rounded-md text-foreground focus-visible:outline-none">
      <span aria-hidden="true" className="grid size-9 place-items-center rounded-full border-2 border-primary text-lg font-semibold leading-none text-primary">
        h<span className="-ml-1 mt-4 size-1.5 rounded-full bg-primary" />
      </span>
      {!compact && <span className="font-display text-2xl font-bold text-left tracking-tight">humanix Store</span>}
    </Link>
  )
}
