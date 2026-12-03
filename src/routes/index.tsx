import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { BookOpen, FlaskConical } from 'lucide-react'
import { AppShell } from '@/components/layout/app-shell'
import { HeaderButton } from '@/components/ui/header-button'
import { PageHeader } from '@/components/ui/page-header'

// Halaman beranda sementara pada Tahap 1 sebelum fitur login dan dasbor dibuat
export const Route = createFileRoute('/')({
  component: HomeRoute,
})

function HomeRoute() {
  const navigate = useNavigate()

  return (
    <AppShell>
      <PageHeader
        title="Aplikasi Administrasi Guru"
        description="Fondasi tampilan dan komponen bersama (Tahap 1) sudah siap digunakan."
        actions={
          import.meta.env.DEV ? (
            <HeaderButton
              icon={FlaskConical}
              onClick={() => void navigate({ to: '/uji-komponen' })}
            >
              Buka Halaman Uji Komponen
            </HeaderButton>
          ) : undefined
        }
      />

      <section className="rounded-box border border-base-300 bg-base-100 p-6">
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-box bg-primary/10 text-primary">
            <BookOpen className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="space-y-2">
            <h2 className="text-base font-semibold text-base-content">
              Tahap 1: Komponen Bersama (Fondasi Tampilan)
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-base-content/75">
              Tema terang/gelap, kerangka halaman, tabel data, formulir, modal, dialog konfirmasi,
              notifikasi toast, dan indikator kata sandi telah disiapkan. Fitur login, database, dan
              menu administrasi guru akan dibangun pada tahap berikutnya.
            </p>
            {import.meta.env.DEV ? (
              <div className="pt-2">
                <Link to="/uji-komponen" className="btn btn-primary btn-sm gap-2">
                  <FlaskConical className="h-4 w-4" aria-hidden="true" />
                  <span>Coba Semua Komponen di /uji-komponen</span>
                </Link>
              </div>
            ) : null}
          </div>
        </div>
      </section>
    </AppShell>
  )
}
