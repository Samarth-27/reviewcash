import { useState, useCallback } from 'react'
import { AppProvider } from './context/AppContext'
import Navbar from './components/layout/Navbar'
import Toast from './components/ui/Toast'

// Pages
import HomePage from './pages/HomePage'
import { ProductsPage, ProductDetailPage } from './pages/ProductPages'
import { LoginPage, RegisterPage } from './pages/AuthPages'
import DashboardPage from './pages/DashboardPage'
import AdminPage from './pages/AdminPage'

export default function App() {
  return <Router />
}

function Router() {
  const [page,      setPage]      = useState('home')
  const [productId, setProductId] = useState(null)

  const navigate = useCallback((target) => {
    setPage(target)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const handleProductSelect = useCallback((id) => {
    setProductId(id)
  }, [])

  const renderPage = () => {
    switch (page) {
      case 'home':
        return <HomePage navigate={navigate} onProductSelect={handleProductSelect} />
      case 'products':
        return <ProductsPage navigate={navigate} onProductSelect={handleProductSelect} />
      case 'product':
        return <ProductDetailPage productId={productId} navigate={navigate} />
      case 'login':
        return <LoginPage navigate={navigate} />
      case 'register':
        return <RegisterPage navigate={navigate} />
      case 'dashboard':
        return <DashboardPage navigate={navigate} onProductSelect={handleProductSelect} />
      case 'admin':
        return <AdminPage navigate={navigate} />
      default:
        return <HomePage navigate={navigate} onProductSelect={handleProductSelect} />
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar currentPage={page} navigate={navigate} />
      <main style={{ flex: 1 }}>
        {renderPage()}
      </main>
      <Toast />
    </div>
  )
}
