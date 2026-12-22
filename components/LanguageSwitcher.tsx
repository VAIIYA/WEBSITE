'use client'

import { useRouter } from 'next/navigation'
import { LOCALE_COOKIE, localeNames, locales, type Locale } from '@/lib/i18n/config'

/** Language picker. The choice is saved in a cookie; page URLs never change. */
export default function LanguageSwitcher({
  locale,
  label,
  className = '',
}: {
  locale: Locale
  label: string
  className?: string
}) {
  const router = useRouter()

  return (
    <select
      value={locale}
      aria-label={label}
      onChange={(e) => {
        document.cookie = `${LOCALE_COOKIE}=${e.target.value}; path=/; max-age=31536000; samesite=lax`
        router.refresh()
      }}
      className={`cursor-pointer rounded-md bg-[#F0EEE6] px-2 py-1 text-[13px] text-[#3D3D3A] transition-colors hover:bg-[#E8E6DC] ${className}`}
    >
      {locales.map((l) => (
        <option key={l} value={l}>
          {localeNames[l]}
        </option>
      ))}
    </select>
  )
}
