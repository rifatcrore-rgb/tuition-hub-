import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'

import App from './App'
import { AuthProvider } from '@/contexts/AuthContext'
import { ThemeProvider } from '@/contexts/ThemeContext'
import { ProtectedRoute } from '@/components/layout/ProtectedRoute'
import { AdminRoute } from '@/components/layout/AdminRoute'
import ErrorPage from '@/pages/ErrorPage'

import Home from '@/pages/Home'
import Login from '@/pages/Login'
import Signup from '@/pages/Signup'
import ForgotPassword from '@/pages/ForgotPassword'
import ResetPassword from '@/pages/ResetPassword'
import Profile from '@/pages/Profile'
import BrowseTuition from '@/pages/BrowseTuition'
import TuitionDetails from '@/pages/TuitionDetails'
import CreateTuition from '@/pages/CreateTuition'
import EditTuition from '@/pages/EditTuition'
import MyPosts from '@/pages/MyPosts'
import AdminDashboard from '@/pages/AdminDashboard'
import NotFound from '@/pages/NotFound'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <Home /> },
      { path: 'login', element: <Login /> },
      { path: 'signup', element: <Signup /> },
      { path: 'forgot-password', element: <ForgotPassword /> },
      { path: 'reset-password', element: <ResetPassword /> },
      { path: 'browse', element: <BrowseTuition /> },
      { path: 'tuition/:id', element: <TuitionDetails /> },
      { path: 'profile', element: <ProtectedRoute><Profile /></ProtectedRoute> },
      { path: 'create-tuition', element: <ProtectedRoute><CreateTuition /></ProtectedRoute> },
      { path: 'edit-tuition/:id', element: <ProtectedRoute><EditTuition /></ProtectedRoute> },
      { path: 'my-posts', element: <ProtectedRoute><MyPosts /></ProtectedRoute> },
      { path: 'admin', element: <AdminRoute><AdminDashboard /></AdminRoute> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </ThemeProvider>
  </StrictMode>
)
