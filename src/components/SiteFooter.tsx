import { useSiteSection } from '../lib/siteApi'

type FooterPayload = {
  brand: { before: string; accent: string }
  copyright: string
  reraLine1: string
  reraNumber: string
  reraLine2: string
}

export function SiteFooter() {
  const { data, error } = useSiteSection<FooterPayload>('VITE_FOOTER_API_URL', '/demo-api/footer.json')

  if (error) {
    return (
      <footer>
        <div className="site-api-error">Footer: {error}</div>
      </footer>
    )
  }

  if (!data) {
    return <footer style={{ minHeight: 80 }} aria-busy="true" />
  }

  return (
    <footer>
      <div className="ft-row">
        <div className="ft-brand">
          {data.brand.before}
          <span>{data.brand.accent}</span>
        </div>
        <div className="ft-copy">{data.copyright}</div>
        <div className="ft-rera">
          {data.reraLine1}
          <strong>{data.reraNumber}</strong>
          <br />
          {data.reraLine2}
        </div>
      </div>
    </footer>
  )
}
