import { useSiteSection } from '../lib/siteApi'

type TitleParts = { before: string; italic: string; after: string }

type OverviewPayload = {
  sectionLabel: string
  title: TitleParts
  body: string
  facts: { key: string; value: string; tone?: 'green' | 'brown' }[]
  certificationsTitle: string
  certifications: { label: string; value: string; tone?: 'green' }[]
}

export function Overview() {
  const { data, error } = useSiteSection<OverviewPayload>('VITE_OVERVIEW_API_URL', '/demo-api/overview.json')

  if (error) {
    return (
      <section className="sec" id="overview">
        <div className="site-api-error">Overview: {error}</div>
      </section>
    )
  }

  if (!data) {
    return <section className="sec" id="overview" style={{ minHeight: 400 }} aria-busy="true" />
  }

  return (
    <section className="sec" id="overview">
      <div className="sec-label">{data.sectionLabel}</div>
      <h2 className="sec-h">
        {data.title.before}
        <em>{data.title.italic}</em>
        {data.title.after}
      </h2>
      <p className="sec-body">{data.body}</p>

      <div className="overview-grid">
        <div className="overview-facts">
          {data.facts.map((row) => (
            <div key={row.key} className="fact-row">
              <span className="fact-key">{row.key}</span>
              <span className={`fact-val${row.tone ? ` ${row.tone}` : ''}`}>{row.value}</span>
            </div>
          ))}
        </div>

        <div>
          <div className="cert-box">
            <div className="cert-title">{data.certificationsTitle}</div>
            <div className="cert-grid">
              {data.certifications.map((c) => (
                <div key={c.label} className="cert-item">
                  <p>{c.label}</p>
                  <span className={c.tone === 'green' ? 'cert-status-mint' : undefined}>{c.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
