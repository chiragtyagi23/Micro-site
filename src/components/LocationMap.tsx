import { useSiteSection } from '../lib/siteApi'

type TitleParts = { before: string; italic: string; after: string }

type LocationPayload = {
  sectionLabel: string
  title: TitleParts
  body: string
  landmarks: { top: string; left: string; line1: string; line2: string }[]
  pinLabel: string
  distances: { label: string; value: string }[]
  legend: { label: string; variant: 'project' | 'roads' | 'green' }[]
}

export function LocationMap() {
  const { data, error } = useSiteSection<LocationPayload>('VITE_LOCATION_API_URL', '/demo-api/location.json')

  if (error) {
    return (
      <section className="sec sec-alt" id="location">
        <div className="site-api-error">Location: {error}</div>
      </section>
    )
  }

  if (!data) {
    return <section className="sec sec-alt" id="location" style={{ minHeight: 400 }} aria-busy="true" />
  }

  return (
    <section className="sec sec-alt" id="location">
      <div className="sec-label">{data.sectionLabel}</div>
      <h2 className="sec-h">
        {data.title.before}
        <em>{data.title.italic}</em>
        {data.title.after}
      </h2>
      <p className="sec-body">{data.body}</p>

      <div className="map-wrap">
        <div className="map-bg" />

        <div className="map-road h1" />
        <div className="map-road h2" />
        <div className="map-road h3" />
        <div className="map-road v1" />
        <div className="map-road v2" />
        <div className="map-road v3" />

        {data.landmarks.map((lm) => (
          <div key={lm.line1} className="map-landmark" style={{ top: lm.top, left: lm.left }}>
            {lm.line1}
            <span>{lm.line2}</span>
          </div>
        ))}

        <div className="map-pin-main">
          <div className="pin-dot" />
          <div className="pin-label">{data.pinLabel}</div>
        </div>

        <div className="dist-list">
          {data.distances.map((d) => (
            <div key={d.label} className="dist-item">
              <span>{d.label}</span>
              <span>{d.value}</span>
            </div>
          ))}
        </div>

        <div className="map-legend">
          {data.legend.map((leg) => (
            <div key={leg.label} className="legend-row">
              <div className={`legend-dot legend-dot--${leg.variant}`} />
              {leg.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
