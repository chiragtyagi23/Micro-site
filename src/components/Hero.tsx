import { scrollToSection, useSiteSection } from '../lib/siteApi'

type HeroPayload = {
  eyebrow: string
  titleLine1: string
  titleLine2Italic: string
  locationLine: string
  metaCells: { value: string; label: string }[]
  primaryCta: { label: string; targetSectionId: string }
  secondaryCta: { label: string; targetSectionId: string }
  badge: string
  mainVisual: { art: string; fontSize: string; opacity: number }
  subVisuals: { art: string; fontSize: string; opacity: number; caption: string }[]
}

export function Hero() {
  const { data, error } = useSiteSection<HeroPayload>('VITE_HERO_API_URL', '/demo-api/hero.json')

  if (error) {
    return (
      <section className="hero" style={{ paddingTop: 100 }}>
        <div className="site-api-error">Hero: {error}</div>
      </section>
    )
  }

  if (!data) {
    return <section className="hero" style={{ minHeight: '100vh', paddingTop: 80 }} aria-busy="true" />
  }

  return (
    <section className="hero">
      <div className="hero-left">
        <div className="hero-eyebrow">{data.eyebrow}</div>
        <h1 className="hero-title">
          {data.titleLine1}
          <br />
          <em>{data.titleLine2Italic}</em>
        </h1>
        <div className="hero-location-line">{data.locationLine}</div>

        <div className="hero-meta">
          {data.metaCells.map((cell) => (
            <div key={cell.label} className="meta-cell">
              <span className="meta-val">{cell.value}</span>
              <span className="meta-key">{cell.label}</span>
            </div>
          ))}
        </div>

        <div className="hero-btns">
          <button type="button" className="btn-pri" onClick={() => scrollToSection(data.primaryCta.targetSectionId)}>
            {data.primaryCta.label}
          </button>
          <button type="button" className="btn-sec" onClick={() => scrollToSection(data.secondaryCta.targetSectionId)}>
            {data.secondaryCta.label}
          </button>
        </div>
      </div>

      <div className="hero-right">
        <div className="img-block img-block-main">
          <div
            className="img-art"
            style={{ fontSize: data.mainVisual.fontSize, opacity: data.mainVisual.opacity }}
          >
            {data.mainVisual.art}
          </div>
          <div className="possession-badge">{data.badge}</div>
        </div>
        <div className="img-block-sub">
          {data.subVisuals.map((sub) => (
            <div key={sub.caption} className="img-sub">
              <div className="img-art" style={{ fontSize: sub.fontSize, opacity: sub.opacity }}>
                {sub.art}
              </div>
              <div className="img-label">{sub.caption}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
