import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { ChevronDown } from 'lucide-react'
import { Brand } from '@/components/Brand'

const tools = [
  { to: '/ai-detector', label: 'AI detector', note: 'See how much of a text reads as AI-written' },
  { to: '/humanizer', label: 'Humanizer', note: 'Swap stiff wording for a natural voice' },
]

const writingCheck =
  'inline-flex w-fit min-h-12 items-center gap-1.5 whitespace-nowrap rounded-lg px-4 text-lg font-semibold text-foreground transition-colors hover:bg-secondary'

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [toolsOpen, setToolsOpen] = useState(false)
  const [mobileToolsOpen, setMobileToolsOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!toolsOpen) return
    const onPointer = (event: MouseEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setToolsOpen(false)
    }
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setToolsOpen(false) }
    document.addEventListener('mousedown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [toolsOpen])

  return (
    <header className="border-b border-border/80">
      <div className="mx-auto flex max-w-content items-center justify-between px-gutter py-3">
        <Brand />
        <nav aria-label="Main navigation" className="hidden items-center gap-6 md:flex">
          <div ref={menuRef} className="relative">
            <button type="button" className={writingCheck} aria-expanded={toolsOpen} aria-controls="tool-menu" onClick={() => setToolsOpen((v) => !v)}>
              Writing check
              <ChevronDown aria-hidden="true" className={`size-5 transition-transform ${toolsOpen ? 'rotate-180' : ''}`} strokeWidth={2} />
            </button>
            {toolsOpen && (
              <div id="tool-menu" className="absolute left-0 top-full z-20 mt-2 w-72 rounded-lg border border-border bg-popover p-2 text-popover-foreground shadow-raised">
                {tools.map((tool) => (
                  <Link key={tool.to} to={tool.to} onClick={() => setToolsOpen(false)} className="block rounded-md px-3 py-2.5 hover:bg-secondary">
                    <span className="block text-sm font-semibold">{tool.label}</span>
                    <span className="block text-xs text-muted-foreground">{tool.note}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>
          <Link to="/pricing" className="min-h-11 content-center text-sm text-muted-foreground transition-colors hover:text-foreground">Plans</Link>
          <Link to="/ai-detector" className="min-h-11 content-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5">Try a scan</Link>
        </nav>
        <button type="button" className="min-h-11 min-w-11 rounded-md border border-border px-3 text-sm md:hidden" aria-expanded={mobileOpen} aria-controls="mobile-nav" onClick={() => setMobileOpen((v) => !v)}>
          {mobileOpen ? 'Close' : 'Menu'}
        </button>
      </div>
      {mobileOpen && (
        <nav id="mobile-nav" aria-label="Mobile navigation" className="flex flex-col items-start gap-1 border-t border-border px-gutter py-3 md:hidden">
          <button type="button" className={`${writingCheck} -ml-4`} aria-expanded={mobileToolsOpen} onClick={() => setMobileToolsOpen((v) => !v)}>
            Writing check
            <ChevronDown aria-hidden="true" className={`size-5 transition-transform ${mobileToolsOpen ? 'rotate-180' : ''}`} strokeWidth={2} />
          </button>
          {mobileToolsOpen && (
            <div className="flex flex-col border-l border-border pl-3">
              {tools.map((tool) => (
                <Link key={tool.to} to={tool.to} className="min-h-11 content-center" onClick={() => setMobileOpen(false)}>{tool.label}</Link>
              ))}
            </div>
          )}
          <Link to="/pricing" className="min-h-11 content-center" onClick={() => setMobileOpen(false)}>Plans</Link>
          <Link to="/ai-detector" className="min-h-11 content-center font-medium text-primary" onClick={() => setMobileOpen(false)}>Try a scan</Link>
        </nav>
      )}
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-content flex-col gap-6 px-gutter py-10 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm space-y-3">
          <Brand compact />
          <p className="text-sm text-muted-foreground">Results are estimates, never proof. The final voice is always yours.</p>
        </div>
        <nav aria-label="Footer navigation" className="flex flex-col gap-1 text-sm">
          {tools.map((tool) => (
            <Link key={tool.to} to={tool.to} className="min-h-11 content-center text-muted-foreground transition-colors hover:text-foreground">{tool.label}</Link>
          ))}
          <Link to="/pricing" className="min-h-11 content-center text-muted-foreground transition-colors hover:text-foreground">Plans</Link>
        </nav>
      </div>
      <div className="border-t border-border/80">
        <p className="mx-auto max-w-content px-gutter py-4 text-xs text-muted-foreground">© {new Date().getFullYear()} Humanix. All rights reserved.</p>
      </div>
    </footer>
  )
}
