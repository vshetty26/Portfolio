import { useEffect } from 'react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom'
import LensCursor from './LensCursor.jsx'
import { RoughFilter } from './ui.jsx'

export default function Layout() {
  const { pathname, hash } = useLocation()

  // Deep links such as /#exhibit-raftaar
  useEffect(() => {
    if (hash) document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ behavior: 'instant' })
  }, [pathname, hash])

  return (
    <>
      <RoughFilter />
      <Outlet />
      <LensCursor />
      <ScrollRestoration />
    </>
  )
}
