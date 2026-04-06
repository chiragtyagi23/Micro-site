import { useEffect, useState } from 'react'
import { cn } from '../lib/cn'
import { useSiteSection } from '../lib/siteApi'
import { Reveal } from './Reveal'

type TitleParts = { before: string; italic: string; after: string }

type Panel = {
  columns: string[]
  rows: string[][]
  priceLabel: string
  price: string
  priceNote: string
  planTag: string
  /** @deprecated Layout now uses a shared blueprint image; kept for API compatibility. */
  planInnerModifier?: '' | '75' | '80'
}

type FloorPlansPayload = {
  sectionLabel: string
  title: TitleParts
  /** Root-relative path served from `public/` (same pattern as gallery `images[].src`), or `https://…`. */
  blueprintImage?: string
  defaultTabId: string
  tabs: { id: string; label: string }[]
  panels: Record<string, Panel>
}

/** `public/blueprints/cocoparisienne-blueprint-354233.jpg` — override via `blueprintImage` in floor plans JSON. */
const DEFAULT_FLOOR_PLAN_BLUEPRINT = '/blueprints/cocoparisienne-blueprint-354233.jpg'

export function FloorPlans() {
  const { data, error } = useSiteSection<FloorPlansPayload>('VITE_FLOORPLANS_API_URL', '/demo-api/floorplans.json')
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    if (!data) return
    setActive((prev) => {
      if (prev && data.panels[prev]) return prev
      if (data.defaultTabId && data.panels[data.defaultTabId]) return data.defaultTabId
      return data.tabs[0]?.id ?? null
    })
  }, [data])

  if (error) {
    return (
      <section id="residences" className="px-6 py-16 min-[961px]:px-12">
        <div className="bg-red-50 px-6 py-3 text-center text-xs text-red-800">Floor plans: {error}</div>
      </section>
    )
  }

  if (!data || !active || !data.panels[active]) {
    return <section id="residences" className="min-h-[400px] px-6 py-16" aria-busy="true" />
  }

  const blueprintSrc = data.blueprintImage?.trim() || DEFAULT_FLOOR_PLAN_BLUEPRINT

  return (
    <section id="residences" className="bg-cream px-6 py-16 min-[961px]:px-12 min-[961px]:py-20">
      <Reveal effect="fade" delay={0}>
        <div className="mb-3.5 flex items-center gap-3 text-[0.68rem] tracking-[0.2em] text-brown uppercase before:h-px before:w-5 before:bg-brown before:content-['']">
          {data.sectionLabel}
        </div>
      </Reveal>
      <Reveal effect="right" delay={60}>
        <h2 className="font-display mb-10 text-[clamp(1.8rem,3vw,2.8rem)] leading-tight font-normal text-dark">
          {data.title.before}
          <em className="text-brown italic">{data.title.italic}</em>
          {data.title.after}
        </h2>
      </Reveal>

      <div
        className={cn(
          '-mx-1 mb-0 flex flex-wrap gap-0.5 pb-4',
          'max-[960px]:mb-0 max-[960px]:grid max-[960px]:grid-cols-3 max-[960px]:gap-px max-[960px]:px-0 max-[960px]:pb-3',
        )}
      >
        {data.tabs.map((tab, i) => (
          <Reveal key={tab.id} effect="up" delay={i * 55}>
            <button
              type="button"
              className={cn(
                'min-w-0 flex-1 px-4 py-3 text-center font-sans text-[0.65rem] font-semibold uppercase tracking-[0.12em] transition-colors',
                'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark',
                active === tab.id
                  ? 'border border-dark bg-dark text-cream shadow-sm max-[960px]:border-0 max-[960px]:bg-dark max-[960px]:text-cream'
                  : 'border border-beige bg-sand text-dark hover:border-brown/25 hover:bg-bxl max-[960px]:border-0 max-[960px]:bg-beige max-[960px]:text-dark max-[960px]:hover:bg-bxl',
              )}
              onClick={() => setActive(tab.id)}
            >
              {tab.label}
            </button>
          </Reveal>
        ))}
      </div>

      {data.tabs.map((tab) => {
        const panel = data.panels[tab.id]
        if (!panel) return null
        const isActive = active === tab.id
        return (
          <div
            key={tab.id}
            className={cn(
              'grid max-[960px]:grid-cols-1 min-[961px]:grid-cols-2 min-[961px]:items-start min-[961px]:gap-12',
              !isActive && 'hidden',
            )}
            id={tab.id}
            aria-hidden={!isActive}
          >
            <div className="flex flex-col gap-8 min-[961px]:min-w-0">
              <div className="max-[960px]:hidden">
                <table className="w-full border-collapse text-[0.8rem] text-dark [&_td]:border [&_td]:border-border [&_td]:px-3 [&_td]:py-2.5 [&_th]:border [&_th]:border-border [&_th]:bg-sand [&_th]:px-3 [&_th]:py-2.5 [&_th]:text-left [&_th]:text-[0.68rem] [&_th]:font-semibold [&_th]:uppercase [&_th]:tracking-[0.08em] [&_th]:text-brown">
                  <thead>
                    <tr>
                      {panel.columns.map((col) => (
                        <th key={col}>{col}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {panel.rows.map((row, ri) => (
                      <tr key={ri}>
                        {row.map((cell, ci) => (
                          <td key={ci}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <ul className="hidden list-none flex-col gap-3 p-0 max-[960px]:flex" aria-label="Unit configurations">
                {panel.rows.map((row, ri) => (
                  <li
                    key={ri}
                    className="rounded border border-border bg-[rgba(255,255,255,0.65)] px-4 py-3 shadow-sm backdrop-blur-sm"
                  >
                    <div className="mb-2 font-sans text-[0.8rem] font-semibold text-dark">{row[0]}</div>
                    {panel.columns.slice(1).map((col, ci) => (
                      <div key={col} className="flex items-baseline justify-between gap-3 border-t border-border py-1.5 first:border-t-0 first:pt-0">
                        <span className="text-[0.72rem] uppercase tracking-[0.06em] text-brown">{col}</span>
                        <span className="text-right text-[0.8rem] font-medium text-dark">{row[ci + 1] ?? '—'}</span>
                      </div>
                    ))}
                  </li>
                ))}
              </ul>

              <div className="border-t border-border pt-6">
                <div className="mb-1 text-[0.65rem] tracking-[0.14em] text-brown uppercase">{panel.priceLabel}</div>
                <div className="font-display text-2xl font-normal text-dark">{panel.price}</div>
                <div className="mt-1 text-[0.78rem] leading-snug text-[#5c554c]">{panel.priceNote}</div>
              </div>
            </div>
            <div className="relative flex min-h-[280px] flex-col items-stretch max-[960px]:mt-4 min-[961px]:min-w-0">
              <div className="absolute left-4 top-4 z-[2] rounded-sm border border-border bg-cream/95 px-3 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-dark shadow-sm backdrop-blur-sm min-[961px]:left-6 min-[961px]:top-6">
                {panel.planTag}
              </div>
              <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-[#e8e4de] p-6 min-[961px]:aspect-[4/3] min-[961px]:p-8">
                <div className="relative w-full max-w-[480px] border border-[rgba(46,46,46,0.12)] bg-cream p-3 shadow-[0_12px_40px_rgba(44,38,32,0.08)] min-[961px]:max-w-none">
                  <img
                    className="block h-auto w-full object-contain"
                    src={blueprintSrc}
                    alt={`${panel.planTag} floor plan blueprint`}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </section>
  )
}
