import { useEffect, useState } from 'react'
import { StudioElementRenderer } from './studio/StudioElementRenderer'

type LandingPageProps = {
  onOpenComponents: () => void
}

export function LandingPage({ onOpenComponents }: LandingPageProps) {
  const [copiedSkill, setCopiedSkill] = useState(false)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'dark')
  }, [])

  async function copySkillCommand() {
    try {
      await navigator.clipboard.writeText('npx skills add LukaG712/Frontwork')
      setCopiedSkill(true)
      window.setTimeout(() => setCopiedSkill(false), 1800)
    } catch {
      // Ignore clipboard failures
    }
  }

  return (
    <div className="lin-page">
      {/* Sticky Linear Glass Navbar */}
      <header className="lin-nav">
        <div className="lin-container lin-nav-inner">
          <a href="#top" className="lin-brand">
            <span className="lin-brand-icon" aria-hidden="true">
              <img src="./mascot-face.png" alt="" />
            </span>
            <span>Frontwork</span>
          </a>

          <nav className="lin-nav-links" aria-label="Primary">
            <a href="#canvas" className="lin-nav-link">Canvas</a>
            <button type="button" className="lin-nav-link" onClick={onOpenComponents}>
              Components
            </button>
            <a href="#live-code" className="lin-nav-link">Live Code</a>
            <a href="#agents" className="lin-nav-link">Agents &amp; MCP</a>
          </nav>

          <div className="lin-nav-actions">
            <button type="button" className="lin-btn lin-btn-sm lin-btn-ghost" onClick={onOpenComponents}>
              Registry
            </button>
            <a
              className="lin-btn lin-btn-sm lin-btn-primary"
              href="https://github.com/LukaG712/Frontwork/releases/latest"
              target="_blank"
              rel="noreferrer"
            >
              Download
            </a>
          </div>
        </div>
      </header>

      {/* Hero + Elevated Product Showcase Window */}
      <section id="top" className="lin-hero">
        <div className="lin-container">
          <div className="lin-hero-top">
            <button type="button" className="lin-pill-link" onClick={onOpenComponents}>
              <span className="lin-pill-badge">New</span>
              <span>Frontwork Studio Kit v1.2 — 93 components</span>
              <span aria-hidden="true">→</span>
            </button>

            <h1>The local-first design studio for teams and agents</h1>

            <p className="lin-hero-sub">
              Purpose-built for designing interfaces, editing live React + Tailwind code, and shipping with 93 Studio Kit primitives.
            </p>

            <div className="lin-hero-cta">
              <a
                className="lin-btn lin-btn-primary"
                href="https://github.com/LukaG712/Frontwork/releases/latest"
                target="_blank"
                rel="noreferrer"
              >
                Download Frontwork ↗
              </a>
              <button type="button" className="lin-btn lin-btn-secondary" onClick={onOpenComponents}>
                Browse Components →
              </button>
            </div>
          </div>

          {/* Elevated Desktop Workspace Window */}
          <div id="canvas" className="lin-showcase-wrap" aria-label="Frontwork Studio Workspace Preview">
            <div className="lin-window-bar">
              <div className="lin-traffic-lights" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span>Frontwork — Analytics Workspace · main</span>
              <span style={{ fontFamily: 'var(--sk-font-mono)', fontSize: 11 }}>100% · Local</span>
            </div>

            <div className="lin-window-body">
              <div className="lin-app-sidebar">
                <div className="lin-app-nav-group">
                  <div className="lin-app-nav-title">Workspace</div>
                  <div className="lin-app-nav-item">Home</div>
                  <div className="lin-app-nav-item is-active">Canvas</div>
                  <div className="lin-app-nav-item">Projects</div>
                  <div className="lin-app-nav-item">Libraries <span style={{ color: '#60a5fa' }}>93</span></div>
                </div>
                <div className="lin-app-nav-group">
                  <div className="lin-app-nav-title">Layers</div>
                  <div className="lin-app-nav-item is-active">Desktop · 1440</div>
                  <div className="lin-app-nav-item">KPI Metric Strip</div>
                  <div className="lin-app-nav-item">Revenue Combo</div>
                  <div className="lin-app-nav-item">Agent Progress</div>
                </div>
              </div>

              <div className="lin-app-canvas">
                <div className="lin-canvas-frame">
                  <div className="lin-frame-tag">
                    <span>Frame · Dashboard Overview</span>
                    <span>1440 × 900</span>
                  </div>
                  <StudioElementRenderer
                    item={{ name: 'Studio · KPI Metric Strip', width: 520, height: 84, studioComponent: 'kpi-strip' }}
                    interactive
                  />
                  <div className="lin-canvas-row">
                    <StudioElementRenderer
                      item={{ name: 'Studio · Revenue Combo Chart', width: 348, height: 184, studioComponent: 'revenue-combo' }}
                      interactive
                    />
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                      <StudioElementRenderer
                        item={{ name: 'Studio · Agent Run Progress', width: 348, height: 92, studioComponent: 'agent-progress' }}
                        interactive
                      />
                      <StudioElementRenderer
                        item={{ name: 'Studio · Pill Switcher', width: 232, height: 38, studioComponent: 'segmented-control' }}
                        interactive
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="lin-app-inspector">
                <div className="lin-prop-block">
                  <span className="lin-prop-label">Layout</span>
                  <div className="lin-prop-grid">
                    <span className="lin-prop-pill">W 1440</span>
                    <span className="lin-prop-pill">H 900</span>
                    <span className="lin-prop-pill">Flex Col</span>
                    <span className="lin-prop-pill">Gap 16</span>
                  </div>
                </div>
                <div className="lin-prop-block">
                  <span className="lin-prop-label">Studio Kit</span>
                  <div className="lin-prop-pill">revenue-combo</div>
                  <div className="lin-prop-pill" style={{ color: '#60a5fa' }}>Studio · Obsidian</div>
                </div>
                <div className="lin-prop-block" style={{ borderBottom: 0 }}>
                  <span className="lin-prop-label">Live Export</span>
                  <div className="lin-prop-pill">React + Tailwind</div>
                </div>
              </div>
            </div>

            <div className="lin-showcase-fade" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* 3 Pillars — Linear Fig 0.1 / 0.2 / 0.3 */}
      <section className="lin-section">
        <div className="lin-container">
          <div className="lin-section-intro">
            <h2>A new species of design tool.</h2>
            <p>
              Purpose-built for modern product engineers with local-first files, live React + Tailwind editing, and AI agents at its core.
            </p>
          </div>

          <div className="lin-pillars">
            <article className="lin-pillar-card">
              <span className="lin-fig-label">Fig 0.1</span>
              <div className="lin-fig-visual">
                <StudioElementRenderer
                  item={{ name: 'Studio · Primary Button', text: 'Deploy Project', width: 168, height: 38, studioComponent: 'button' }}
                  interactive
                />
              </div>
              <div>
                <h3>Purpose-built for code</h3>
                <p>Every layer maps cleanly to semantic JSX, Tailwind classes, and W3C design tokens on disk.</p>
              </div>
            </article>

            <article className="lin-pillar-card">
              <span className="lin-fig-label">Fig 0.2</span>
              <div className="lin-fig-visual">
                <StudioElementRenderer
                  item={{ name: 'Studio · Agent Status Strip', width: 320, height: 46, studioComponent: 'agent-status-strip' }}
                  preview
                />
              </div>
              <div>
                <h3>Powered by agents</h3>
                <p>Native MCP server and multi-agent choreography let AI inspect frames, critique UX, and stage diffs.</p>
              </div>
            </article>

            <article className="lin-pillar-card">
              <span className="lin-fig-label">Fig 0.3</span>
              <div className="lin-fig-visual">
                <StudioElementRenderer
                  item={{ name: 'Studio · Toggle Switch Row', text: 'Instant local sync', width: 220, height: 32, studioComponent: 'switch' }}
                  interactive
                />
              </div>
              <div>
                <h3>Designed for speed</h3>
                <p>Runs locally on Windows, macOS, and Linux with zero cloud lock-in, instant autosave, and 60fps canvas editing.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Feature Section 1: Studio Kit (93 Components) */}
      <section className="lin-section">
        <div className="lin-container">
          <div className="lin-section-intro">
            <h2>93 components, zero guesswork.</h2>
            <div>
              <p>
                Drop tactile buttons, command palettes, agent blocks, and vector SVG charts straight onto your canvas — all sharing one cohesive obsidian token system.
              </p>
              <button type="button" className="lin-learn-link" onClick={onOpenComponents}>
                Explore all 93 components →
              </button>
            </div>
          </div>

          <div className="lin-kit-bento">
            <div className="lin-bento-tile">
              <StudioElementRenderer
                item={{ name: 'Studio · Command Palette', width: 360, height: 210, studioComponent: 'command-palette' }}
                preview
                interactive
              />
            </div>
            <div className="lin-bento-tile">
              <StudioElementRenderer
                item={{ name: 'Studio · Velocity Area Chart', width: 348, height: 174, studioComponent: 'velocity-area' }}
                preview
              />
            </div>
            <div className="lin-bento-tile">
              <StudioElementRenderer
                item={{ name: 'Studio · Goal Rings Widget', width: 268, height: 140, studioComponent: 'goal-rings' }}
                preview
              />
            </div>
          </div>

          <div className="lin-feature-pills">
            <div className="lin-feature-pill">50 Base Primitives <span>+</span></div>
            <div className="lin-feature-pill">19 Studio Blocks <span>+</span></div>
            <div className="lin-feature-pill">19 Vector Charts <span>+</span></div>
            <div className="lin-feature-pill">12 Display Fonts <span>+</span></div>
            <div className="lin-feature-pill">W3C Design Tokens <span>+</span></div>
          </div>
        </div>
      </section>

      {/* Feature Section 2: Build, Review & Ship (Live Code Diff) */}
      <section id="live-code" className="lin-section">
        <div className="lin-container">
          <div className="lin-section-intro">
            <h2>Build, review, and ship live.</h2>
            <p>
              Attach any local Vite + React project, click elements in the live preview, and patch Tailwind classes with AST-safe diffs you review before writing to disk.
            </p>
          </div>

          <div className="lin-diff-panel">
            <div className="lin-code-pane">
              <div className="lin-code-header">
                <span>src/components/AnalyticsHeader.tsx</span>
                <span style={{ color: '#6ee7b7' }}>+2 −2 · Staged</span>
              </div>
              <div className="lin-diff-line">{'export function AnalyticsHeader() {'}</div>
              <div className="lin-diff-line">{'  return ('}</div>
              <div className="lin-diff-line lin-diff-del">{'-   <section className="rounded-lg bg-zinc-900 p-4">'}</div>
              <div className="lin-diff-line lin-diff-add">{'+   <section className="rounded-[14px] bg-[#121216] p-5">'}</div>
              <div className="lin-diff-line">{'      <h2 className="text-sm font-medium text-zinc-100">'}</div>
              <div className="lin-diff-line lin-diff-del">{'-       Monthly Telemetry'}</div>
              <div className="lin-diff-line lin-diff-add">{'+       Workspace Revenue & Telemetry'}</div>
              <div className="lin-diff-line">{'      </h2>'}</div>
              <div className="lin-diff-line">{'    </section>'}</div>
              <div className="lin-diff-line">{'  )'}</div>
              <div className="lin-diff-line">{'}'}</div>
            </div>

            <div className="lin-diff-preview">
              <StudioElementRenderer
                item={{ name: 'Studio · Activity Notification', text: 'Diff verified & applied\nAnalyticsHeader.tsx updated cleanly.', width: 320, height: 74, studioComponent: 'notification' }}
              />
              <StudioElementRenderer
                item={{ name: 'Studio · Live Execution Checklist', width: 320, height: 108, studioComponent: 'execution-checklist' }}
              />
            </div>
          </div>

          <div className="lin-feature-pills">
            <div className="lin-feature-pill">AST-Safe Tailwind Patcher <span>+</span></div>
            <div className="lin-feature-pill">Staged Diff Review <span>+</span></div>
            <div className="lin-feature-pill">Multi-Viewport Preview <span>+</span></div>
            <div className="lin-feature-pill">Zero Cloud Lock-In <span>+</span></div>
          </div>
        </div>
      </section>

      {/* Feature Section 3: Agents & MCP */}
      <section id="agents" className="lin-section">
        <div className="lin-container">
          <div className="lin-section-intro">
            <h2>AI and MCP automations.</h2>
            <p>
              Connect Claude, Codex, or Cursor directly to your open canvas over MCP — or install the Frontwork agent skill in a single command.
            </p>
          </div>

          <div className="lin-agent-grid">
            <div className="lin-agent-card">
              <StudioElementRenderer
                item={{ name: 'Studio · Reasoning Trace Card', width: 348, height: 126, studioComponent: 'reasoning-trace' }}
                interactive
              />
              <StudioElementRenderer
                item={{ name: 'Studio · Prompt Composer Bar', width: 420, height: 98, studioComponent: 'prompt-composer' }}
                interactive
              />
            </div>

            <div className="lin-agent-card" style={{ justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <span className="lin-fig-label">FRONTWORK SKILL &amp; MCP</span>
                <h3 style={{ margin: 0, fontSize: 18, fontWeight: 500 }}>Install the official agent skill</h3>
                <p style={{ margin: 0, fontSize: 13.5, color: '#8a8f98', lineHeight: 1.55 }}>
                  Give your coding agent full awareness of Frontwork&apos;s canvas schema, Studio Kit primitives, and live Tailwind codegen.
                </p>
              </div>
              <div className="lin-cli-box">
                <code>npx skills add LukaG712/Frontwork</code>
                <button type="button" className="lin-btn lin-btn-sm lin-btn-secondary" onClick={() => void copySkillCommand()}>
                  {copiedSkill ? 'Copied ✓' : 'Copy'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA Band */}
      <section className="lin-container">
        <div className="lin-cta-band">
          <div>
            <h2>Built for the future.</h2>
            <h2 style={{ color: '#8a8f98' }}>Available today.</h2>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <button type="button" className="lin-btn lin-btn-secondary" onClick={onOpenComponents}>
              Browse 93 Components
            </button>
            <a
              className="lin-btn lin-btn-primary"
              href="https://github.com/LukaG712/Frontwork/releases/latest"
              target="_blank"
              rel="noreferrer"
            >
              Download Frontwork ↗
            </a>
          </div>
        </div>
      </section>

      {/* Minimal Linear Footer */}
      <footer className="lin-footer">
        <div className="lin-container lin-footer-inner">
          <div className="lin-brand" style={{ fontSize: 13, color: '#8a8f98' }}>
            <span className="lin-brand-icon" aria-hidden="true" style={{ width: 20, height: 20 }}>
              <img src="./mascot-face.png" alt="" />
            </span>
            <span>Frontwork Studio · Local-first visual design &amp; live code editor</span>
          </div>
          <div className="lin-footer-links">
            <button type="button" className="lin-nav-link" onClick={onOpenComponents}>
              Components
            </button>
            <a href="https://github.com/LukaG712/Frontwork" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://github.com/LukaG712/Frontwork/releases/latest" target="_blank" rel="noreferrer">Releases</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
