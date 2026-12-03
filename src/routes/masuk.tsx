import { createFileRoute, Link } from '@tanstack/react-router'
import { Lock } from 'lucide-react'
import { EmptyState } from '@/components/ui/empty-state'

// Halaman /masuk sementara (belum ada fitur login pada Tahap 1).
// Disediakan agar pengujian pengalihan error global 401 (belum login) bisa dilihat hasilnya.
export const Route = createFileRoute('/masuk')({
  component: LoginPlaceholderRoute,
})

function LoginPlaceholderRoute() {
  return (
    <div className="flex min-h-svh items-center justify-center bg-base-200 p-4">
      <div className="w-full max-w-md">
        <EmptyState
          icon={Lock}
          title="Halaman Masuk"
          description="Anda diarahkan ke halaman ini karena sesi belum masuk (401). Fitur login akan dibangun pada tahap autentikasi."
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
