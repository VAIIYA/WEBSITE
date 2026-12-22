'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Wordmark from '@/components/Wordmark'
import LanguageSwitcher from '@/components/LanguageSwitcher'
import type { Locale } from '@/lib/i18n/config'
import type { Dictionary } from '@/lib/i18n/dictionaries'

type NavDict = Dictionary['nav']

function buildLinks(t: NavDict) {
  const primaryLinks = [
    { href: '/apps', name: t.apps },
    { href: '/games', name: t.games },
    { href: '/websites', name: t.web },
    { href: '/podcast', name: t.podcast },
  ]
  const secondaryLinks = [
    { href: '/shop', name: t.shop },
    { href: '/portfolio', name: t.portfolio },
  ]
  const mobileLinks = [
    { href: '/', name: t.home },
    ...primaryLinks,
    ...secondaryLinks,
    { href: '/about', name: t.about },
  ]
  return { primaryLinks, secondaryLinks, mobileLinks }
}

const pill =
  'inline-flex items-center rounded-md px-2.5 py-1 text-[13px] text-[#3D3D3A] transition-colors hover:bg-[#E8E6DC] hover:text-ink'

export default function Header({ locale, t }: { locale: Locale; t: NavDict }) {
  const { primaryLinks, secondaryLinks, mobileLinks } = buildLinks(t)
  const pathname = usePathname()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => setIsMenuOpen(false), [pathname])

  const isActive = (href: string) => pathname === href || (href !== '/' && pathname?.startsWith(href))

  return (
    <header
      className={`sticky top-0 z-50 bg-ivory/90 backdrop-blur-md transition-[border-color] duration-300 border-b ${
        isScrolled || isMenuOpen ? 'border-[#E8E6DC]' : 'border-transparent'
      }`}
    >
      <nav className="mx-auto grid h-16 max-w-site grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-6 lg:px-10">
        {/* Left: primary nav */}
        <div className="hidden items-center gap-1 lg:flex">
          {primaryLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`${pill} ${isActive(link.href) ? 'bg-[#E8E6DC] text-ink' : 'bg-[#F0EEE6]'}`}
            >
              {link.name}
            </Link>
          ))}
        </div>
        <div className="lg:hidden" />

        {/* Center: wordmark */}
        <Link href="/" aria-label={t.homeLabel} className="justify-self-center text-ink">
          <Wordmark className="text-[19px] sm:text-[21px]" />
        </Link>

        {/* Right: secondary nav + CTA */}
        <div className="flex items-center justify-end gap-1">
          <div className="hidden items-center gap-1 lg:flex">
            {secondaryLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`${pill} ${isActive(link.href) ? 'bg-[#E8E6DC] text-ink' : 'bg-[#F0EEE6]'}`}
              >
                {link.name}
              </Link>
            ))}
          </div>
          <Link
            href="/contact"
            className="ml-1 hidden items-center rounded-md bg-ink px-3 py-1 text-[13px] text-ivory transition-colors hover:bg-[#3D3D3A] sm:inline-flex"
          >
            {t.contact}
          </Link>
          <LanguageSwitcher locale={locale} label={t.language} className="ml-1 hidden sm:inline-block" />

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="ml-1 inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#F0EEE6] text-ink transition-colors hover:bg-[#E8E6DC] lg:hidden"
            aria-label={isMenuOpen ? t.closeMenu : t.openMenu}
            aria-expanded={isMenuOpen}
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.75}>
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 8h16M4 16h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="border-t border-[#E8E6DC] bg-ivory px-4 pb-8 pt-4 sm:px-6 lg:hidden">
          <ul className="divide-y divide-[#E8E6DC]">
            {mobileLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="flex items-center justify-between py-3.5 font-serif text-2xl text-ink"
                >
                  {link.name}
                  <span aria-hidden="true" className="text-base text-[#87867F]">&rarr;</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/contact" className="btn btn-dark mt-6 w-full">
            {t.contactStudio}
          </Link>
          <LanguageSwitcher locale={locale} label={t.language} className="mt-4 w-full py-2.5 text-sm sm:hidden" />
        </div>
      )}
    </header>
  )
}
