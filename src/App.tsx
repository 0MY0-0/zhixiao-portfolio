import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { StoreProvider } from './store'
import { AuthUIProvider } from './AuthUI'
import IdentityPage from './pages/IdentityPage'
import HighSchoolPage from './pages/HighSchoolPage'
import CollegePickPage from './pages/CollegePickPage'
import ForumPage from './pages/ForumPage'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

function AnimatedRoutes() {
  const location = useLocation()
  useEffect(() => {
    const titles: Record<string, string> = {
      '/': '知校 · 查大学，问学长',
      '/high': '工作台 · 知校',
      '/pick': '选择院校 · 知校',
      '/forum': '交流论坛 · 知校',
    }
    document.title = titles[location.pathname] ?? '知校'
  }, [location.pathname])

  return (
    <AnimatePresence mode="wait">
      <motion.div key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.28, ease: 'easeOut' }}>
        <Routes location={location}>
          <Route path="/" element={<IdentityPage />} />
          <Route path="/high" element={<HighSchoolPage />} />
          <Route path="/pick" element={<CollegePickPage />} />
          <Route path="/forum" element={<ForumPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <AuthUIProvider>
      <StoreProvider>
        <BrowserRouter>
          <ScrollToTop />
          <AnimatedRoutes />
        </BrowserRouter>
      </StoreProvider>
    </AuthUIProvider>
  )
}
