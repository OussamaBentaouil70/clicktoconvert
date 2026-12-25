import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { findRoute } from './routes'
import { applyClientMeta } from './seo'
import Layout from './components/Layout'

export default function App() {
  const { pathname } = useLocation()
  const route = findRoute(pathname)

  useEffect(() => {
    applyClientMeta(route)
  }, [route])

  return <Layout>{route.element}</Layout>
}
