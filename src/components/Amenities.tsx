import { useSiteSection } from '../lib/siteApi'

type TitleParts = { before: string; italic: string; after: string }

type AmenitiesPayload = {
  sectionLabel: string
  title: TitleParts
  items: { icon: string; name: string; desc: string }[]
}

export function Amenities() {
  const { data, error } = useSiteSection<AmenitiesPayload>('VITE_AMENITIES_API_URL', '/demo-api/amenities.json')

  if (error) {
    return (
      <section className="sec" id="amenities">
        <div className="site-api-error">Amenities: {error}</div>
      </section>
    )
  }

  if (!data) {
    return <section className="sec" id="amenities" style={{ minHeight: 400 }} aria-busy="true" />
  }

  return (
    <section className="sec" id="amenities">
      <div className="sec-label">{data.sectionLabel}</div>
      <h2 className="sec-h">
        {data.title.before}
        <em>{data.title.italic}</em>
        {data.title.after}
      </h2>

      <div className="am-grid">
        {data.items.map((item) => (
          <div key={item.name} className="am-cell">
            <span className="am-icon">{item.icon}</span>
            <div className="am-name">{item.name}</div>
            <div className="am-desc">{item.desc}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
