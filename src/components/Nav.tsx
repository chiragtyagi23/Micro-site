import { type MouseEvent, useEffect, useState } from 'react'
import { scrollToSection, useSiteSection } from '../lib/siteApi'

type NavPayload = {
  logo: { textMain: string; textSecondary: string }
  menuItems: { label: string; link: string }[]
  cta: { label: string; link: string }
}

export function Nav() {
  const { data, error } = useSiteSection<NavPayload>('VITE_NAV_API_URL', '/demo-api/nav.json')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [menuOpen])

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 961px)')
    const onChange = () => {
      if (mq.matches) setMenuOpen(false)
    }
    mq.addEventListener('change', onChange)
    onChange()
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const onNavClick = (e: MouseEvent<HTMLAnchorElement>, link: string) => {
    e.preventDefault()
    scrollToSection(link)
    setMenuOpen(false)
  }

  const onCta = () => {
    scrollToSection(data?.cta.link ?? '#enquiry')
    setMenuOpen(false)
  }

  if (error) {
    return <div className="site-api-error site-api-error--nav">Navigation: {error}</div>
  }

  if (!data) {
    return <nav className="nav--loading" aria-busy="true" />
  }

  return (
    <nav className={`nav${menuOpen ? ' nav--menu-open' : ''}`} aria-label="Main navigation">
      {menuOpen ? (
        <button
          type="button"
          className="nav-scrim"
          aria-label="Close menu"
          tabIndex={-1}
          onClick={() => setMenuOpen(false)}
        />
      ) : null}

      <div className="nav-bar">
        <a
          href="/"
          className="nav-logo"
          onClick={(e) => {
            e.preventDefault()
            setMenuOpen(false)
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
        >
          <span className="nav-logo__main">{data.logo.textMain}</span>
          <span className="nav-logo__accent"> {data.logo.textSecondary}</span>
        </a>

        <ul className="nav-menu nav-menu--desktop">
          {data.menuItems.map((item) => (
            <li key={item.label}>
              <a href={item.link} className="nav-link" onClick={(e) => onNavClick(e, item.link)}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-actions-desktop">
          <button type="button" className="nav-cta nav-cta--desktop" onClick={onCta}>
            {data.cta.label}
          </button>
        </div>

        <div className="nav-actions-mobile">
          <button type="button" className="nav-cta nav-cta--mobile-bar" onClick={onCta}>
            {data.cta.label}
          </button>
          <button
            type="button"
            className="nav-burger"
            aria-expanded={menuOpen}
            aria-controls="nav-mobile-drawer"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span className="nav-burger__lines" aria-hidden="true">
              <span className="nav-burger__line" />
              <span className="nav-burger__line" />
              <span className="nav-burger__line" />
            </span>
          </button>
        </div>
      </div>

      <div
        id="nav-mobile-drawer"
        className="nav-drawer"
        aria-hidden={!menuOpen}
        inert={menuOpen ? undefined : true}
      >
        <ul className="nav-menu nav-menu--mobile">
          {data.menuItems.map((item) => (
            <li key={item.label}>
              <a href={item.link} className="nav-link nav-link--mobile" onClick={(e) => onNavClick(e, item.link)}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <button type="button" className="nav-cta nav-cta--drawer" onClick={onCta}>
          {data.cta.label}
        </button>
      </div>
    </nav>
  )
}
