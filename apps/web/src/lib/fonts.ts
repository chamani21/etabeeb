import localFont from 'next/font/local'

// Bundled so builds need no Google Fonts access (OFL licence in app/fonts).
export const notoNaskhArabic = localFont({
  src: '../app/fonts/NotoNaskhArabic.woff2',
  weight: '400',
  display: 'swap',
  variable: '--font-noto-naskh-arabic',
})
