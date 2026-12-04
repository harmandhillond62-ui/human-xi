import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router'
import Home from '@/pages/Home'
import { Meta } from '@/components/Meta'

// Routes are code-split so the first paint carries only the landing page.
const NotFound = lazy(() => import('@/pages/NotFound'))
const Pricing = lazy(() => import('@/pages/Pricing'))

/* No shell is decided here, and no landmark either: whether this site has a
   header, a nav or a footer is the first turn's decision, and the page owns its
   own `main` — one wrapped around every route would be a second one. */
export default function App() {
  return (
    <Suspense fallback={<div className="px-gutter py-24 text-sm text-muted-foreground">Loading…</div>}>
      <Routes>
        <Route index element={<><Meta title="Humanix Life — thoughtful text analysis" description="Review a draft sentence by sentence with Humanix Life. Explore writing patterns and get a simple wording suggestion while keeping the final voice yours; results are estimates, never proof." /><Home /></>} />
        <Route path="pricing" element={<><Meta title="Humanix Life plans — clear options, no hidden charges" description="Compare Humanix Life's proposed text-review plans, daily limits and character allowances. Checkout is not active, and no payment can be taken." /><Pricing /></>} />
        <Route path="*" element={<><Meta title="Page not found — Humanix Life" description="That Humanix address could not be found. Return to the text analysis tool." /><NotFound /></>} />
      </Routes>
    </Suspense>
  )
}
