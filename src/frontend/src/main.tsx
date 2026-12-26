import { StrictMode, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { Toaster } from 'sonner'
import { DooTaskProvider, useDooTask } from '@/lib/dootask'
import { LocaleProvider } from '@/lib/i18n'
import { QuotesWorkbench } from '@/pages/QuotesWorkbench'
import './styles.css'

const PublicQuotePage = lazy(() =>
  import('@/pages/PublicQuotePage').then((m) => ({
    default: m.PublicQuotePage,
  })),
)

function extractPublicShareToken(): string | null {
  if (typeof window === 'undefined') return null
  const match = window.location.pathname.match(
    /^(?:\/apps\/quotes)?\/q\/([^/?#]+)\/?$/,
  )
  return match?.[1] ? decodeURIComponent(match[1]) : null
}

function InternalApp() {
  const { theme } = useDooTask()
  return (
    <>
      <QuotesWorkbench />
      <Toaster
        position="top-center"
        richColors
        theme={theme}
        toastOptions={{
          style: {
            marginTop: 'var(--overlay-top, 0px)',
          },
        }}
      />
    </>
  )
}

function RootRouter() {
  const publicToken = extractPublicShareToken()
  if (publicToken) {
    return (
      <>
        <Suspense
          fallback={
            <div className="min-h-full p-6">
              <div className="mx-auto max-w-4xl h-48 animate-pulse rounded-2xl bg-[var(--block)]" />
            </div>
          }
        >
          <PublicQuotePage shareToken={publicToken} />
        </Suspense>
        <Toaster position="top-center" richColors />
      </>
    )
  }
  return (
    <DooTaskProvider>
      <InternalApp />
    </DooTaskProvider>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LocaleProvider>
      <RootRouter />
    </LocaleProvider>
  </StrictMode>,
)
