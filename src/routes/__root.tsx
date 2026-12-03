import { type QueryClient } from '@tanstack/react-query'
import {
  createRootRouteWithContext,
  HeadContent,
  Link,
  Outlet,
  Scripts,
  useNavigate,
  useRouterState,
} from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'
import { FileQuestion, Home } from 'lucide-react'
import { type ReactNode, useEffect } from 'react'
import { ConfirmProvider } from '@/components/feedback/confirm-dialog'
import { RootError } from '@/components/feedback/root-error'
import { EmptyState } from '@/components/ui/empty-state'
import { ToastProvider } from '@/components/ui/toast'
import { registerGlobalErrorHandlers } from '@/lib/query-client'
import {
  getThemeAntiFlickerScript,
  hydrateThemeStore,
  InitialThemeContext,
  parseThemePreference,
  subscribeToSystemTheme,
} from '@/lib/theme-store'
import { THEME_COOKIE_NAME } from '@/shared/constants/roles'
import type { ThemePreference } from '@/shared/types/common'
import appCss from '@/styles/app.css?url'

export interface RouterContext {
  queryClient: QueryClient
}

interface RootLoaderData {
  initialTheme?: ThemePreference
}

// Membaca cookie pilihan tema langsung di server saat SSR agar HTML awal langsung memakai tema yang benar
const getInitialThemeFromCookie = createServerFn({ method: 'GET' }).handler(
  async (): Promise<ThemePreference> => {
    const { getCookie } = await import('@tanstack/react-start/server')
    const cookieValue = getCookie(THEME_COOKIE_NAME)
    return parseThemePreference(cookieValue)
  },
)

export const Route = createRootRouteWithContext<RouterContext>()({
  loader: async () => {
    const initialTheme = await getInitialThemeFromCookie()
    return { initialTheme }
  },
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      {
        name: 'viewport',
        content:
          'width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content',
      },
      { title: 'Kasiaar — Administrasi Guru' },
      {
        name: 'description',
        content:
          'Aplikasi web administrasi guru untuk jurnal mengajar, presensi, dan nilai siswa mengacu pada Kurikulum Merdeka.',
      },
      { property: 'og:title', content: 'Kasiaar — Administrasi Guru' },
      {
        property: 'og:description',
        content:
          'Aplikasi web administrasi guru untuk jurnal mengajar, presensi, dan nilai siswa mengacu pada Kurikulum Merdeka.',
      },
      { property: 'og:type', content: 'website' },
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossOrigin: 'anonymous',
      },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap',
      },
    ],
    scripts: [
      {
        children: getThemeAntiFlickerScript(),
      },
    ],
  }),
  shellComponent: RootDocument,
  component: RootRouteComponent,
  errorComponent: ({ reset }) => <RootError reset={reset} />,
  notFoundComponent: () => <RootNotFound />,
})

// Kerangka dokumen HTML utama yang selalu membungkus halaman normal, halaman error, maupun halaman 404
function RootDocument({ children }: { children: ReactNode }) {
  // Baca tema awal secara aman dari root match agar tidak ikut error bila loader gagal
  const initialTheme = useRouterState({
    select: (state) => {
      const rootLoaderData = state.matches[0]?.loaderData as RootLoaderData | undefined
      return rootLoaderData?.initialTheme ?? 'system'
    },
  })

  // Sinkronkan store tema dengan nilai cookie SSR dan pantau perubahan tema perangkat
  useEffect(() => {
    hydrateThemeStore(initialTheme)
    return subscribeToSystemTheme()
  }, [initialTheme])

  // Atribut data-theme hanya diisi jika pengguna memilih tema manual; jika 'system', biarkan kosong agar mengikuti perangkat
  const htmlThemeAttr = initialTheme === 'system' ? undefined : initialTheme

  return (
    <html lang="id" data-theme={htmlThemeAttr} suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body className="min-h-svh bg-base-200 text-base-content">
        <InitialThemeContext.Provider value={initialTheme}>
          <ToastProvider>
            <ConfirmProvider>{children}</ConfirmProvider>
          </ToastProvider>
        </InitialThemeContext.Provider>
        <Scripts />
      </body>
    </html>
  )
}

// Komponen rute utama yang merender isi halaman aktif serta menghubungkan penanganan error akses global
function RootRouteComponent() {
  const navigate = useNavigate()
  const currentPathname = useRouterState({ select: (state) => state.location.pathname })

  // Hubungkan penanganan error akses global QueryClient (401 -> /masuk, 403 -> /tanpa-akses)
  useEffect(() => {
    return registerGlobalErrorHandlers({
      onUnauthorized: () => {
        if (currentPathname !== '/masuk') {
          void navigate({ to: '/masuk' })
        }
      },
      onForbidden: () => {
        if (currentPathname !== '/tanpa-akses') {
          void navigate({ to: '/tanpa-akses' })
        }
      },
    })
  }, [navigate, currentPathname])

  return <Outlet />
}

// Halaman 404 ketika alamat tidak ditemukan
function RootNotFound() {
  return (
    <div className="flex min-h-svh items-center justify-center bg-base-200 p-4">
      <div className="w-full max-w-md">
        <EmptyState
          icon={FileQuestion}
          title="Halaman tidak ditemukan"
          description="Alamat yang Anda buka tidak tersedia atau sedang tidak aktif."
          action={
            <Link to="/" className="btn btn-primary btn-sm min-h-10 gap-1.5 whitespace-nowrap">
              <Home className="h-4 w-4" aria-hidden="true" />
              <span>Kembali ke Beranda</span>
            </Link>
          }
        />
      </div>
    </div>
  )
}
