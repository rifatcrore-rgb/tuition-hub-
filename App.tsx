import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { PageLoader } from '@/components/ui/LoadingSpinner'

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Toaster
        position="top-center"
        toastOptions={{
          className: 'font-body text-sm',
          style: { borderRadius: '12px', background: '#0f4c3a', color: '#fbfaf6' },
          success: { iconTheme: { primary: '#e63946', secondary: '#fbfaf6' } },
        }}
      />
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
