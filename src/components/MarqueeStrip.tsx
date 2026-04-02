import { useSiteSection } from '../lib/siteApi'

type MarqueePayload = { items: string[] }

export function MarqueeStrip() {
  const { data, error } = useSiteSection<MarqueePayload>('VITE_MARQUEE_API_URL', '/demo-api/marquee.json')

  if (error || !data?.items?.length) {
    return error ? (
      <div className="strip">
        <div className="site-api-error">Marquee: {error}</div>
      </div>
    ) : null
  }

  const doubled = [...data.items, ...data.items]

  return (
    <div className="strip">
      <div className="strip-inner">
        {doubled.map((text, i) => (
          <span key={`${text}-${i}`} className="strip-item">
            {text}
          </span>
        ))}
      </div>
    </div>
  )
}
