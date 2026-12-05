import type { Metadata, Viewport } from "next"
import { Anybody, Geist, Geist_Mono } from "next/font/google"
import Script from "next/script"
import { Abertura, SCRIPT_ABERTURA } from "@/components/site/abertura"
import { NavegacaoMovel } from "@/components/site/navegacao"
import { Provedores } from "@/components/provedores"
import { MARCA } from "@/lib/marca"
import "./globals.css"
import "@/styles/rodape-orbital.css"
import "@/styles/hero-orbital.css"

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] })
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] })
const display = Anybody({ variable: "--font-display-face", subsets: ["latin"], axes: ["wdth"] })

export const metadata: Metadata = {
  metadataBase: new URL(MARCA.url),
  title: { default: `${MARCA.nome} · ${MARCA.slogan}`, template: `%s · ${MARCA.nome}` },
  description: MARCA.descricao,
  applicationName: MARCA.nome,
  keywords: [
    "imagem de satélite",
    "imagem de satélite de hoje",
    "satélites ao vivo",
    "NASA",
    "Landsat",
    "Sentinel-2",
    "MODIS",
    "VIIRS",
    "Amazonia-1",
    "CBERS",
    "queimadas",
    "desmatamento",
    "time-lapse",
    "foto da Terra",
    "EPIC",
  ],
  authors: [{ name: "devrafcks", url: "https://github.com/devrafcks" }],
  creator: "devrafcks",
  category: "education",
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "pt_BR", siteName: MARCA.nome, url: "/" },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  formatDetection: { telephone: false },
}

const DADOS_ESTRUTURADOS = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: MARCA.nome,
      url: MARCA.url,
      inLanguage: "pt-BR",
      description: MARCA.descricao,
      publisher: { "@type": "Organization", name: MARCA.lab },
    },
    {
      "@type": "WebApplication",
      name: MARCA.nome,
      url: MARCA.url,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Web",
      inLanguage: "pt-BR",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
      description: MARCA.descricao,
      creator: { "@type": "Person", name: "devrafcks", url: "https://github.com/devrafcks" },
    },
  ],
}

export const viewport: Viewport = {
  themeColor: "#08090d",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${geist.variable} ${geistMono.variable} ${display.variable} dark h-full antialiased`}
    >
      <body className="min-h-full">
        <script dangerouslySetInnerHTML={{ __html: SCRIPT_ABERTURA }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(DADOS_ESTRUTURADOS) }}
        />
        {/*
          O painel de acessibilidade SeeB envolve o body num #seeb-content-wrapper
          para aplicar filtros. Já renderizamos esse wrapper para que o script não
          mova nós que o React controla (isso quebrava a navegação).
        */}
        <div id="seeb-content-wrapper" className="min-h-full">
          <Provedores>
            <Abertura />
            {children}
            <NavegacaoMovel />
          </Provedores>
        </div>
        {/*
          SeeB no canto inferior direito no desktop. No celular a barra de navegação
          ocupa a base da tela, então o botão começa no meio da borda direita. Só
          define a posição na primeira visita: a escolha do visitante prevalece.
        */}
        <Script id="seeb-widget" strategy="afterInteractive">
          {`try{if(!localStorage.getItem("seeb.settings"))localStorage.setItem("seeb.settings",JSON.stringify({widgetPositionPreset:matchMedia("(min-width:1024px)").matches?"bottom-right":"right-center"}))}catch(e){}var s=document.createElement("script");s.src="https://seeb-widget.pages.dev/widget.js";s.defer=true;document.body.appendChild(s);`}
        </Script>
      </body>
    </html>
  )
}
