import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import '@fontsource/libre-caslon-display'
import '@fontsource/libre-caslon-text/400.css'
import '@fontsource/libre-caslon-text/400-italic.css'
import '@fontsource/libre-caslon-text/700.css'
import '@fontsource-variable/libre-franklin'
import '@fontsource-variable/jetbrains-mono'
import './index.css'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import CaseFile from './pages/CaseFile.jsx'
import NotFound from './pages/NotFound.jsx'

// A data router is required for the exhibit-photo view transitions.
const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/case-files/:slug', element: <CaseFile /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
