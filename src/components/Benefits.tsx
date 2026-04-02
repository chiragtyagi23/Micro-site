import { useSiteSection } from '../lib/siteApi'

type TitleParts = { before: string; italic: string; after: string }

type BenefitsPayload = {
  sectionLabel: string
  title: TitleParts
  items: { num: string; title: string; text: string }[]
  visualArt: string
  stats: { value: string; label: string }[]
}

export function Benefits() {
  const { data, error } = useSiteSection<BenefitsPayload>('VITE_BENEFITS_API_URL', '/demo-api/benefits.json')

  if (error) {
    return (
      <section className="sec sec-dark" id="benefits">
        <div className="site-api-error">Benefits: {error}</div>
      </section>
    )
  }

  if (!data) {
    return <section className="sec sec-dark" id="benefits" style={{ minHeight: 400 }} aria-busy="true" />
  }

  return (
    <section className="sec sec-dark" id="benefits">
      <div className="sec-label sec-label-light">{data.sectionLabel}</div>
      <h2 className="sec-h sec-h-light">
        {data.title.before}
        <em>{data.title.italic}</em>
        {data.title.after}
      </h2>

      <div className="benefits-layout">
        <div className="benefit-list">
          {data.items.map((item) => (
            <div key={item.num} className="benefit-item">
              <div className="benefit-num">{item.num}</div>
              <div className="benefit-body">
                <div className="benefit-title">{item.title}</div>
                <div className="benefit-text">{item.text}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="benefit-visual">
          <div className="benefit-art">{data.visualArt}</div>
          <div className="benefit-stats">
            {data.stats.map((s) => (
              <div key={s.label} className="bstat">
                <span className="bstat-n">{s.value}</span>
                <div className="bstat-l">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
