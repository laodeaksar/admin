import { Link, useRouterState } from '@tanstack/react-router'
import { BookOpen, FlaskConical, Home, Menu, X } from 'lucide-react'
import { type ReactNode, useEffect, useState } from 'react'
import { ThemeToggle } from './theme-toggle'

export interface AppShellNavItem {
  to: string
  label: string
  icon: typeof Home
}

export interface AppShellProps {
  children: ReactNode
}

// Menu navigasi sementara pada Tahap 1 (hanya halaman yang benar-benar ada, tanpa tautan mati)
function getPlaceholderNavItems(): AppShellNavItem[] {
  const items: AppShellNavItem[] = [
    {
      to: '/',
      label: 'Beranda',
      icon: Home,
    },
  ]

  if (import.meta.env.DEV) {
    items.push({
      to: '/uji-komponen',
      label: 'Uji Komponen',
      icon: FlaskConical,
    })
  }

  return items
}

// Kerangka halaman utama setelah login (_app): header, sidebar desktop, drawer HP, dan ThemeToggle
export function AppShell({ children }: AppShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = useRouterState({ select: (state) => state.location.pathname })
  const navItems = getPlaceholderNavItems()

  // Menutup drawer HP saat tombol Escape ditekan
  useEffect(() => {
    if (!mobileMenuOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mobileMenuOpen])

  const renderNavLinks = () => (
    <nav aria-label="Navigasi utama" className="space-y-1 p-3">
      {navItems.map((item) => {
        const Icon = item.icon
        const isActive = pathname === item.to
        return (
          <Link
            key={item.to}
            to={item.to}
            onClick={() => setMobileMenuOpen(false)}
            className={`flex min-h-11 items-center gap-3 rounded-field px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
              isActive
                ? 'bg-primary text-primary-content'
                : 'text-base-content/80 hover:bg-base-200 hover:text-base-content'
            }`}
          >
            <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="truncate">{item.label}</span>
          </Link>
        )
      })}
    </nav>
  )

  return (
    <div className="flex min-h-svh flex-col bg-base-200 text-base-content lg:flex-row">
      {/* Sidebar tetap untuk layar desktop */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-base-300 bg-base-100 lg:flex">
        <div className="flex h-14 items-center gap-2.5 border-b border-base-300 px-4">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-field bg-primary text-primary-content">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
          </div>
          <span className="truncate text-base font-bold tracking-tight text-base-content">
            Kasiaar
          </span>
        </div>

        <div className="flex-1 overflow-y-auto">{renderNavLinks()}</div>

        <div className="border-t border-base-300 p-3">
          <p className="px-2 text-xs leading-relaxed text-base-content/60">
            Menu fitur administrasi guru akan ditambahkan pada tahap berikutnya.
          </p>
        </div>
      </aside>

      {/* Laci navigasi (drawer) khusus layar HP/tablet */}
      {mobileMenuOpen ? (
        <div className="fixed inset-0 z-30 flex lg:hidden" role="dialog" aria-modal="true" aria-label="Menu navigasi">
          <div
            className="fixed inset-0 bg-neutral/60"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 flex w-72 max-w-[82vw] flex-col border-r border-base-300 bg-base-100">
            <div className="flex h-14 items-center justify-between border-b border-base-300 px-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-field bg-primary text-primary-content">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                </div>
                <span className="text-base font-bold tracking-tight text-base-content">
                  Kasiaar
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="btn btn-ghost btn-sm btn-square text-base-content"
                aria-label="Tutup menu"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto">{renderNavLinks()}</div>

            <div className="border-t border-base-300 p-3">
              <ThemeToggle showLabel className="w-full justify-start" />
            </div>
          </aside>
        </div>
      ) : null}

      {/* Area header + konten utama */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between gap-4 border-b border-base-300 bg-base-100 px-4 lg:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="btn btn-ghost btn-square btn-sm min-h-10 min-w-10 text-base-content lg:hidden"
              aria-label="Buka menu navigasi"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>

            <Link
              to="/"
              className="flex items-center gap-2 text-base font-bold tracking-tight whitespace-nowrap text-base-content lg:hidden"
            >
              <BookOpen className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>Kasiaar</span>
            </Link>

            <span className="hidden text-sm font-medium text-base-content/70 lg:inline">
              Administrasi Guru · Kurikulum Merdeka
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <ThemeToggle />
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6">
          {children}
        </main>
      </div>
    </div>
  )
}
