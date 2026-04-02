import { useEffect, useState } from 'react'
import { useSiteSection } from '../lib/siteApi'

type TitleParts = { before: string; italic: string; after: string }

type Panel = {
  columns: string[]
  rows: string[][]
  priceLabel: string
  price: string
  priceNote: string
  planTag: string
  planInnerModifier: '' | '75' | '80'
}

type FloorPlansPayload = {
  sectionLabel: string
  title: TitleParts
  defaultTabId: string
  tabs: { id: string; label: string }[]
  panels: Record<string, Panel>
}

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
      <section className="sec" id="residences">
        <div className="site-api-error">Floor plans: {error}</div>
      </section>
    )
  }

  if (!data || !active || !data.panels[active]) {
    return <section className="sec" id="residences" style={{ minHeight: 400 }} aria-busy="true" />
  }

  return (
    <section className="sec" id="residences">
      <div className="sec-label">{data.sectionLabel}</div>
      <h2 className="sec-h">
        {data.title.before}
        <em>{data.title.italic}</em>
        {data.title.after}
      </h2>

      <div className="fp-tabs">
        {data.tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`fp-tab${active === tab.id ? ' active' : ''}`}
            onClick={() => setActive(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {data.tabs.map((tab) => {
        const panel = data.panels[tab.id]
        if (!panel) return null
        const mod = panel.planInnerModifier
        const innerClass =
          mod === '75' ? 'fp-plan-inner fp-plan-inner--75' : mod === '80' ? 'fp-plan-inner fp-plan-inner--80' : 'fp-plan-inner'

        return (
          <div
            key={tab.id}
            className={`fp-content${active === tab.id ? ' active' : ''}`}
            id={tab.id}
            aria-hidden={active !== tab.id}
          >
            <div className="fp-specs">
              <div className="fp-table-wrap fp-table-wrap--desktop">
                <table className="fp-table">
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

              <ul className="fp-cards" aria-label="Unit configurations">
                {panel.rows.map((row, ri) => (
                  <li key={ri} className="fp-card">
                    <div className="fp-card__title">{row[0]}</div>
                    {panel.columns.slice(1).map((col, ci) => (
                      <div key={col} className="fp-card__row">
                        <span className="fp-card__k">{col}</span>
                        <span className="fp-card__v">{row[ci + 1] ?? '—'}</span>
                      </div>
                    ))}
                  </li>
                ))}
              </ul>

              <div className="fp-price-block">
                <div className="fp-price-label">{panel.priceLabel}</div>
                <div className="fp-price-tag">{panel.price}</div>
                <div className="fp-price-note">{panel.priceNote}</div>
              </div>
            </div>
            <div className="fp-plan-art">
              <div className="fp-bhk-tag">{panel.planTag}</div>
              <div className={innerClass}>
                <div className="fp-plan-label">Floor Plan</div>
              </div>
            </div>
          </div>
        )
      })}
    </section>
  )
}
