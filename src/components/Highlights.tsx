import { useSiteSection } from '../lib/siteApi'

type TitleParts = { before: string; italic: string; after: string }

type HighlightsPayload = {
  sectionLabel: string
  title: TitleParts
  items: { num: string; icon: string; title: string; text: string }[]
}

export function Highlights() {
  const { data, error } = useSiteSection<HighlightsPayload>('VITE_HIGHLIGHTS_API_URL', '/demo-api/highlights.json')

  if (error) {
    return (
      <section className="sec sec-alt" id="highlights">
        <div className="site-api-error">Highlights: {error}</div>
      </section>
    )
  }

  if (!data) {
    return <section className="sec sec-alt" id="highlights" style={{ minHeight: 400 }} aria-busy="true" />
  }

  return (
    <section className="sec sec-alt" id="highlights">
      <div className="sec-label">{data.sectionLabel}</div>
      <h2 className="sec-h">
        {data.title.before}
        <em>{data.title.italic}</em>
        {data.title.after}
      </h2>

      <div className="highlights-grid">
        {data.items.map((cell) => (
          <div key={cell.num} className="hl-cell" data-num={cell.num}>
            <div className="hl-icon">{cell.icon}</div>
            <div className="hl-title">{cell.title}</div>
            <div className="hl-text">{cell.text}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
