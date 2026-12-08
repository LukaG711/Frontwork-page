import { useEffect, useMemo, useState } from 'react'
import { isExternalLibraryItem } from './studio/ExternalLibraryRenderer'
import { resolveStudioComponent } from './studio/studioCatalog'
import { StudioElementRenderer } from './studio/StudioElementRenderer'
import { IconClose, IconSearch } from './studio/studioIcons'

type KitComponent = {
  name: string
  type: 'text' | 'rectangle' | 'button' | 'image'
  text: string
  width: number
  height: number
  color: string
  background: string
  fontSize?: number
  fontWeight?: string
  fontFamily?: string
  borderRadius?: number
  category?: string
  astryxComponent?: string
  astryxVariant?: string
  studioComponent?: string
  studioVariant?: string
  externalLibrary?: string
  externalComponent?: string
  externalVariant?: string
}

type KitToken = {
  name: string
  value: string
}

type KitPack = {
  id: string
  name: string
  description: string
  version: string
  category: string
  accent?: string
  tokens: KitToken[]
  components: KitComponent[]
}

type RegistryEntry = {
  id: string
  name: string
  description: string
  version: string
  category: string
  accent?: string
  componentCount: number
  tokenCount?: number
  url: string
}

const RAW_BASE = 'https://raw.githubusercontent.com/LukaG712/Frontwork/main/kits'

const SECTION_BLURBS: Record<string, string> = {
  Foundations: 'Typography scale and semantic surface tokens',
  Base: 'Core interactive primitives and form controls',
  Blocks: 'Agentic workflows, dashboards, and studio panels',
  Charts: 'Vector SVG telemetry, gauges, and analytics'
}

function shortCategory(cat: string): string {
  const parts = cat.split('·')
  return parts[parts.length - 1]?.trim() || cat
}

function cleanDisplayName(name: string): string {
  return name.replace(/^Studio\s*·\s*/i, '').trim()
}

async function fetchJsonWithFallback<T>(localPath: string, remoteUrl: string): Promise<T> {
  try {
    const res = await fetch(localPath)
    if (res.ok) return (await res.json()) as T
  } catch {
    // Fall back to GitHub raw
  }
  const fallback = await fetch(remoteUrl)
  if (!fallback.ok) throw new Error(`HTTP ${fallback.status}`)
  return (await fallback.json()) as T
}

type ComponentsCatalogPageProps = {
  onNavigateHome: () => void
}

export function ComponentsCatalogPage({ onNavigateHome }: ComponentsCatalogPageProps) {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [kits, setKits] = useState<RegistryEntry[]>([])
  const [activeKitId, setActiveKitId] = useState<string>('')
  const [loadedPacks, setLoadedPacks] = useState<Record<string, KitPack>>({})
  const [loadingPack, setLoadingPack] = useState(false)
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [inspected, setInspected] = useState<KitComponent | null>(null)
  const [copiedJson, setCopiedJson] = useState(false)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  useEffect(() => {
    void fetchJsonWithFallback<{ kits: RegistryEntry[] }>('./kits/registry.json', `${RAW_BASE}/registry.json`)
      .then((data) => {
        const list = Array.isArray(data.kits) ? data.kits : []
        setKits(list)
        if (list[0]) setActiveKitId(list[0].id)
      })
      .catch(() => undefined)
  }, [])

  const activeEntry = kits.find((k) => k.id === activeKitId) ?? kits[0]
  const activePack = activeEntry ? loadedPacks[activeEntry.id] : undefined

  useEffect(() => {
    if (!activeEntry || loadedPacks[activeEntry.id]) return
    let mounted = true
    setLoadingPack(true)
    const filename = `${activeEntry.id}.frontwork-kit.json`
    void fetchJsonWithFallback<KitPack>(`./kits/${filename}`, activeEntry.url)
      .then((pack) => {
        if (!mounted) return
        setLoadedPacks((prev) => ({ ...prev, [activeEntry.id]: pack }))
      })
      .catch(() => undefined)
      .finally(() => {
        if (mounted) setLoadingPack(false)
      })
    return () => {
      mounted = false
    }
  }, [activeEntry, loadedPacks])

  useEffect(() => {
    setCategory('All')
    setQuery('')
  }, [activeKitId])

  useEffect(() => {
    if (!inspected) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setInspected(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [inspected])

  const categories = useMemo(() => {
    if (!activePack) return ['All']
    const set = new Set<string>()
    for (const c of activePack.components) {
      if (c.category) set.add(shortCategory(c.category))
    }
    return ['All', ...Array.from(set)]
  }, [activePack])

  const groupedSections = useMemo(() => {
    if (!activePack) return []
    const q = query.trim().toLowerCase()
    const filtered = activePack.components.filter((c) => {
      const cat = c.category ? shortCategory(c.category) : 'Components'
      if (category !== 'All' && cat !== category) return false
      if (q && !`${c.name} ${c.type} ${c.text} ${c.category ?? ''}`.toLowerCase().includes(q)) return false
      return true
    })

    const map = new Map<string, KitComponent[]>()
    for (const item of filtered) {
      const key = item.category ? shortCategory(item.category) : 'Components'
      const list = map.get(key) ?? []
      list.push(item)
      map.set(key, list)
    }
    return Array.from(map.entries()).map(([title, items]) => ({
      title,
      blurb: SECTION_BLURBS[title] ?? '',
      items
    }))
  }, [activePack, category, query])

  function handleDownloadPack(pack: KitPack) {
    const blob = new Blob([JSON.stringify(pack, null, 2)], { type: 'application/json;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${pack.id}.frontwork-kit.json`
    link.click()
    URL.revokeObjectURL(url)
  }

  async function handleCopyComponentJson(comp: KitComponent) {
    try {
      await navigator.clipboard.writeText(JSON.stringify(comp, null, 2))
      setCopiedJson(true)
      window.setTimeout(() => setCopiedJson(false), 1600)
    } catch {
      // Ignore clipboard failures
    }
  }

  return (
    <div className="bui-shell">
      {mobileNavOpen && (
        <div
          className="bui-drawer-backdrop"
          role="presentation"
          onClick={() => setMobileNavOpen(false)}
        />
      )}

      {/* BoardUI Floating Left Sidebar */}
      <aside className={`bui-sidebar${mobileNavOpen ? ' is-open' : ''}`} aria-label="Kit Registry navigation">
        <div className="bui-sidebar-top">
          <div className="bui-brand-row">
            <button
              type="button"
              className="bui-brand-lockup"
              onClick={onNavigateHome}
              style={{ background: 'transparent', border: 0, padding: 0, cursor: 'pointer' }}
            >
              <span className="bui-brand-mark" aria-hidden="true">
                <img src="./mascot-face.png" alt="" />
              </span>
              <span className="bui-brand-name">Frontwork</span>
            </button>
            {activePack && <span className="bui-ver-badge">v{activePack.version}</span>}
          </div>

          <label className="bui-search">
            <IconSearch size={14} color="currentColor" />
            <input
              aria-label="Search components"
              placeholder="Search components…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>

          <div className="bui-nav-group">
            <div className="bui-nav-label">UI Kits</div>
            {kits.map((kit) => {
              const isActive = kit.id === (activeEntry?.id ?? '')
              return (
                <button
                  key={kit.id}
                  type="button"
                  className={`bui-nav-item${isActive ? ' is-active' : ''}`}
                  onClick={() => {
                    setActiveKitId(kit.id)
                    setMobileNavOpen(false)
                  }}
                >
                  <span className="bui-nav-item-left">
                    <span className="bui-kit-dot" style={{ background: isActive ? '#ffffff' : (kit.accent ?? '#3392ff') }} />
                    <span>{kit.name}</span>
                  </span>
                  <span className="bui-nav-count">{kit.componentCount}</span>
                </button>
              )
            })}
          </div>

          {groupedSections.length > 1 && (
            <div className="bui-nav-group">
              <div className="bui-nav-label">Sections</div>
              {groupedSections.map((sec) => (
                <a
                  key={sec.title}
                  href={`#section-${sec.title.toLowerCase()}`}
                  className="bui-nav-item"
                  onClick={() => setMobileNavOpen(false)}
                >
                  <span>{sec.title}</span>
                  <span className="bui-nav-count">{sec.items.length}</span>
                </a>
              ))}
            </div>
          )}
        </div>

        <div className="bui-sidebar-footer">
          <div className="bui-theme-toggle" role="group" aria-label="Color theme">
            <button
              type="button"
              className={`bui-theme-btn${theme === 'light' ? ' is-active' : ''}`}
              onClick={() => setTheme('light')}
            >
              Light
            </button>
            <button
              type="button"
              className={`bui-theme-btn${theme === 'dark' ? ' is-active' : ''}`}
              onClick={() => setTheme('dark')}
            >
              Dark
            </button>
          </div>

          <div className="bui-footer-links">
            <a href="https://github.com/LukaG712/Frontwork" target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
            <a href="https://github.com/LukaG712/Frontwork/releases/latest" target="_blank" rel="noreferrer">
              Desktop App ↗
            </a>
          </div>
        </div>
      </aside>

      {/* Main Catalog Column (964px centered, BoardUI /components layout) */}
      <main className="bui-main">
        <div className="bui-column">
          <header className="bui-header">
            <nav className="bui-breadcrumb" aria-label="Breadcrumb">
              <button
                type="button"
                onClick={onNavigateHome}
                style={{ background: 'transparent', border: 0, padding: 0, color: 'inherit', font: 'inherit', cursor: 'pointer' }}
              >
                Frontwork
              </button>
              <span className="bui-breadcrumb-sep">/</span>
              <span>Components</span>
              {activePack && (
                <>
                  <span className="bui-breadcrumb-sep">/</span>
                  <span className="bui-breadcrumb-current">{activePack.name}</span>
                </>
              )}
            </nav>

            <div className="bui-title-row">
              <div className="bui-title-left">
                <button
                  type="button"
                  className="bui-menu-btn"
                  aria-label="Toggle navigation"
                  onClick={() => setMobileNavOpen((o) => !o)}
                >
                  ☰
                </button>
                <h1>{activePack?.name ?? 'Components'}</h1>
              </div>

              <div className="bui-header-actions">
                {categories.length > 1 && (
                  <div className="bui-segmented" role="tablist" aria-label="Filter by section">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        role="tab"
                        aria-selected={category === cat}
                        className={`bui-seg-item${category === cat ? ' is-active' : ''}`}
                        onClick={() => setCategory(cat)}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                )}

                {activePack && (
                  <button
                    type="button"
                    className="sk-btn sk-btn-secondary sk-btn-sm"
                    onClick={() => handleDownloadPack(activePack)}
                  >
                    Download JSON ↓
                  </button>
                )}

                <a
                  className="sk-btn sk-btn-primary sk-btn-sm"
                  href="https://github.com/LukaG712/Frontwork/releases/latest"
                  target="_blank"
                  rel="noreferrer"
                >
                  Open in Frontwork ↗
                </a>
              </div>
            </div>

            {activePack && <p className="bui-intro">{activePack.description}</p>}
          </header>

          {activePack && activePack.tokens.length > 0 && (
            <div className="bui-token-strip" aria-label="Color tokens">
              {activePack.tokens.map((t) => (
                <div className="bui-token-chip" key={t.name}>
                  <span className="bui-token-dot" style={{ backgroundColor: t.value }} />
                  <span>{t.name.replace(/^Studio\s*·\s*/i, '')}</span>
                  <code>{t.value}</code>
                </div>
              ))}
            </div>
          )}

          {loadingPack ? (
            <div className="bui-empty">Loading kit components…</div>
          ) : groupedSections.length === 0 ? (
            <div className="bui-empty">No components match &ldquo;{query}&rdquo;.</div>
          ) : (
            groupedSections.map((section) => (
              <section
                key={section.title}
                id={`section-${section.title.toLowerCase()}`}
                className="bui-section"
              >
                <div className="bui-section-head">
                  <h2>{section.title}</h2>
                  <span className="bui-section-count">{section.items.length}</span>
                  {section.blurb && <span className="bui-section-blurb">{section.blurb}</span>}
                </div>

                <div className="bui-grid">
                  {section.items.map((comp, idx) => {
                    const isStudio = Boolean(resolveStudioComponent(comp)) || isExternalLibraryItem(comp) || Boolean(comp.astryxComponent)
                    return (
                      <article
                        className="bui-showcase-card"
                        key={`${comp.name}-${idx}`}
                        tabIndex={0}
                        onClick={() => setInspected(comp)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault()
                            setInspected(comp)
                          }
                        }}
                      >
                        <div className="bui-card-stage">
                          {isStudio ? (
                            <StudioElementRenderer item={comp} preview interactive />
                          ) : (
                            <div
                              className="bui-fallback-sample"
                              style={{
                                color: comp.color,
                                backgroundColor: comp.background,
                                borderRadius: comp.borderRadius ?? 8,
                                fontSize: comp.fontSize ? Math.min(comp.fontSize, 22) : 14,
                                fontWeight: comp.fontWeight ?? '500',
                                fontFamily: comp.fontFamily,
                                maxWidth: Math.min(comp.width, 250)
                              }}
                            >
                              {comp.text || comp.name}
                            </div>
                          )}
                          <div className="bui-card-fade" aria-hidden="true" />
                        </div>

                        <div className="bui-card-caption">
                          <h3>{cleanDisplayName(comp.name)}</h3>
                          <p>
                            {comp.width} × {comp.height} · {comp.externalComponent ?? comp.astryxComponent ?? comp.studioComponent ?? comp.type}
                          </p>
                        </div>
                      </article>
                    )
                  })}
                </div>
              </section>
            ))
          )}
        </div>
      </main>

      {/* Component Inspector Modal */}
      {inspected && (
        <div
          className="bui-modal-backdrop"
          role="presentation"
          onClick={() => setInspected(null)}
        >
          <section
            className="bui-modal"
            role="dialog"
            aria-modal="true"
            aria-label={inspected.name}
            onClick={(e) => e.stopPropagation()}
          >
            <header className="bui-modal-header">
              <h3>{cleanDisplayName(inspected.name)}</h3>
              <button
                type="button"
                className="sk-btn sk-btn-secondary sk-btn-sm"
                aria-label="Close"
                onClick={() => setInspected(null)}
                style={{ width: 30, padding: 0 }}
              >
                <IconClose size={14} />
              </button>
            </header>

            <div className="bui-modal-stage">
              {(resolveStudioComponent(inspected) || isExternalLibraryItem(inspected) || Boolean(inspected.astryxComponent)) ? (
                <div style={{ width: Math.min(inspected.width, 520), maxWidth: '100%' }}>
                  <StudioElementRenderer item={inspected} interactive />
                </div>
              ) : (
                <div
                  className="bui-fallback-sample"
                  style={{
                    color: inspected.color,
                    backgroundColor: inspected.background,
                    borderRadius: inspected.borderRadius ?? 8,
                    fontSize: inspected.fontSize ?? 16,
                    fontWeight: inspected.fontWeight ?? '500',
                    fontFamily: inspected.fontFamily
                  }}
                >
                  {inspected.text || inspected.name}
                </div>
              )}
            </div>

            <footer className="bui-modal-footer">
              <span>
                {inspected.category ?? inspected.type} · {inspected.width} × {inspected.height}
              </span>
              <button
                type="button"
                className="sk-btn sk-btn-primary sk-btn-sm"
                onClick={() => void handleCopyComponentJson(inspected)}
              >
                {copiedJson ? 'Copied JSON ✓' : 'Copy Kit JSON'}
              </button>
            </footer>
          </section>
        </div>
      )}
    </div>
  )
}
