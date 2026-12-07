import { useEffect, useState } from 'react'
import { ComponentsCatalogPage } from './ComponentsCatalogPage'
import { LandingPage } from './LandingPage'

type Route = 'home' | 'components'

function readRoute(): Route {
  const hash = window.location.hash.toLowerCase()
  const path = window.location.pathname.toLowerCase()
  if (hash.startsWith('#/components') || hash === '#components' || path.endsWith('/components')) {
    return 'components'
  }
  return 'home'
}

export default function App() {
  const [route, setRoute] = useState<Route>(() => readRoute())

  useEffect(() => {
    const onChange = () => setRoute(readRoute())
    window.addEventListener('hashchange', onChange)
    window.addEventListener('popstate', onChange)
    return () => {
      window.removeEventListener('hashchange', onChange)
      window.removeEventListener('popstate', onChange)
    }
  }, [])

  function navigateTo(next: Route) {
    if (next === 'components') {
      window.location.hash = '#/components'
    } else {
      window.location.hash = ''
    }
    setRoute(next)
    window.scrollTo({ top: 0 })
  }

  if (route === 'components') {
    return <ComponentsCatalogPage onNavigateHome={() => navigateTo('home')} />
  }

  return <LandingPage onOpenComponents={() => navigateTo('components')} />
}
