import "./globals.css";

export const metadata = {
  title: "Yaadgaar · पुरानी यादों का संगीत — Nostalgic Indian Music Playlists",
  description:
    "Yaadgaar — Explore 70+ nostalgic Indian music playlist websites. Highway bus songs, 90s Bollywood, regional folk, barbershop classics & more. Purani yaadein, hamesha.",
  keywords: [
    "playlist", "songs", "old song", "og playlist", "hindi songs", "bollywood",
    "90s songs", "indian music", "nostalgic", "purani yaadein", "gaane",
    "music website", "deluxe saloon", "yaadgaar",
  ],
  authors: [{ name: "Yaadgaar" }],
  openGraph: {
    title: "Yaadgaar · पुरानी यादों का संगीत",
    description:
      "70+ nostalgic Indian music playlist websites — highway radios, barbershop cassettes, 90s Bollywood & more.",
    type: "website",
    locale: "hi_IN",
    images: ["/hero/yaadgaar-hero.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Yaadgaar · पुरानी यादों का संगीत",
    description: "70+ nostalgic Indian music playlist websites in one place.",
    images: ["/hero/yaadgaar-hero.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: "#F2E3C6",
};

export default function RootLayout({ children }) {
  return (
    <html lang="hi">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,500;1,9..144,600&family=DM+Serif+Display&family=Space+Grotesk:wght@400;500;600;700&family=Noto+Sans+Devanagari:wght@400;500;600;700&family=Caveat:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen antialiased">
        {/* Film grain overlay */}
        <div className="grain-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}