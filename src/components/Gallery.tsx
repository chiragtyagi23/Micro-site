import { useSiteSection } from '../lib/siteApi'

type TitleParts = { before: string; italic: string; after: string }

type GalleryPayload = {
  sectionLabel: string
  title: TitleParts
  cells: {
    background: string
    art: string
    artSize: string
    artOpacity: number
    tag: string
    feature: boolean
  }[]
}

export function Gallery() {
  const { data, error } = useSiteSection<GalleryPayload>('VITE_GALLERY_API_URL', '/demo-api/gallery.json')

  if (error) {
    return (
      <section className="sec sec-beige" id="gallery">
        <div className="site-api-error">Gallery: {error}</div>
      </section>
    )
  }

  if (!data) {
    return <section className="sec sec-beige" id="gallery" style={{ minHeight: 400 }} aria-busy="true" />
  }

  return (
    <section className="sec sec-beige" id="gallery">
      <div className="sec-label">{data.sectionLabel}</div>
      <h2 className="sec-h">
        {data.title.before}
        <em>{data.title.italic}</em>
        {data.title.after}
      </h2>

      <div className="gallery-mosaic">
        {data.cells.map((cell) => (
          <div
            key={cell.tag}
            className={`gal-cell${cell.feature ? ' gal-cell--feature' : ''}`}
            style={{ background: cell.background }}
          >
            <div className="gal-art" style={{ fontSize: cell.artSize, opacity: cell.artOpacity }}>
              {cell.art}
            </div>
            <div className="gal-tag">{cell.tag}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
