import React from 'react'

export default function Head() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  const logoUrl = `${siteUrl}/image.png`

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "url": siteUrl,
    "logo": logoUrl,
    "name": "TIMEDZ",
  }

  return (
    <>
      <link rel="icon" href="/image.png" />
      <link rel="shortcut icon" href="/image.png" />
      <link rel="apple-touch-icon" href="/image.png" />

      <meta property="og:logo" content={logoUrl} />
      <meta property="og:image" content={logoUrl} />
      <meta name="twitter:image" content={logoUrl} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  )
}
