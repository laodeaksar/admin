import { createFileRoute, Outlet } from '@tanstack/react-router'
import { AppShell } from '@/components/layout/app-shell'

// Kerangka layout halaman setelah login (_app)
// Penjagaan sesi login dan peran akan ditambahkan pada tahap autentikasi nanti
export const Route = createFileRoute('/_app')({
  component: AppLayoutRoute,
})

function AppLayoutRoute() {
  return (
    <AppShell>
      <Outlet />
    </AppShell>
  )
}
