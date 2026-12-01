import Link from 'next/link'
import { MobileMenu } from '@/components/site/MobileMenu'
import { whatsappLink } from '@/lib/store'
import { HomeLink } from './HomeLink'
import { ScrollDirection } from './ScrollDirection'

const LEFT = [
  { href: '/collection', label: 'Collection' },
  { href: '/necklaces', label: 'Necklaces' },
  { href: '/earrings', label: 'Earrings' },
  { href: '/pendants', label: 'Pendants' },
  { href: '/rings', label: 'Rings' },
  { href: '/bangles', label: 'Bangles' },
]
const RIGHT = [
  { href: '/bracelets', label: 'Bracelets' },
  { href: '/leg-rings', label: 'Leg Rings' },
  { href: '/payals', label: 'Payals' },
  { href: '/mangalsutras', label: 'Bridal' },
  { href: '/visit', label: 'Visit' },
]

/**
 * The house header, set like a jeweller's letterhead: the name at the centre in fine
 * spaced capitals, the rooms either side in small lettering, on frosted champagne glass
 * with a gold hairline beneath. Transparent over the homepage's opening scene.
 */
export function Header() {
  return (
    <header className="site-header fixed inset-x-0 top-0 z-40">
      <ScrollDirection />
      <div className="site-header-row mx-auto grid h-16 max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center px-[var(--gutter)]">
        <nav aria-label="Collections" className="site-nav hidden items-center gap-[clamp(1.2rem,0.4rem+1.4vw,2.4rem)] min-[1360px]:flex">
          <HomeLink className="link-underline" />
          {LEFT.map((n) => (
            <Link prefetch={false} key={n.href} href={n.href} className="link-underline whitespace-nowrap">{n.label}</Link>
          ))}
        </nav>
        <span className="min-[1360px]:hidden"><MobileMenu /></span>
        <Link prefetch={false} href="/" className="site-brand font-display" aria-label="Platera, home">PLATERA</Link>
        <div className="site-nav flex items-center justify-end gap-[clamp(1.2rem,0.4rem+1.4vw,2.4rem)]">
          {RIGHT.map((n) => (
            <Link prefetch={false} key={n.href} href={n.href} className="link-underline hidden whitespace-nowrap min-[1360px]:inline">{n.label}</Link>
          ))}
          <a href={whatsappLink('Hello Platera, I have a question.')} target="_blank" rel="noopener" className="bag-link" aria-label="Chat with Platera on WhatsApp">
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden className="bag-icon">
              <path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
          </a>
        </div>
      </div>
    </header>
  )
}
