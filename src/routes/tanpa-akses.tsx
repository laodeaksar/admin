import { createFileRoute, Link } from '@tanstack/react-router'
import { ShieldAlert } from 'lucide-react'
import { EmptyState } from '@/components/ui/empty-state'

// Halaman standar ketika pengguna membuka halaman atau aksi yang bukan hak aksesnya (403)
export const Route = createFileRoute('/tanpa-akses')({
  component: ForbiddenRoute,
})

function ForbiddenRoute() {
  return (
    <div className="flex min-h-svh items-center justify-center bg-base-200 p-4">
      <div className="w-full max-w-md">
        <EmptyState
          icon={ShieldAlert}
          title="Anda Tidak Memiliki Akses"
          description="Peran akun Anda tidak berhak membuka halaman atau melakukan tindakan ini."
          action={
            import.meta.env.DEV ? (
              <Link to="/uji-komponen" className="btn btn-primary btn-sm">
                Kembali ke Uji Komponen
              </Link>
            ) : (
              <Link to="/" className="btn btn-primary btn-sm">
                Kembali ke Beranda
              </Link>
            )
          }
        />
      </div>
    </div>
  )
}
