import type { Metadata } from "next";
import { Barlow_Condensed, Manrope } from "next/font/google";
import { notFound } from "next/navigation";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import { assetPath, SITE_ORIGIN } from "@/lib/base-path";
import "../globals.css";

const bodyFont = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const displayFont = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ lang: "pt-br" }, { lang: "en" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const isEn = lang === "en";
  return {
    metadataBase: new URL(SITE_ORIGIN),
    title: {
      default: isEn
        ? "VATBRZ — Brazil on your frequency"
        : "VATBRZ — O Brasil na sua frequência",
      template: "%s | VATBRZ",
    },
    description: isEn
      ? "The Brazilian division of VATSIM. Resources for pilots and controllers, events and a community connected by virtual aviation."
      : "A divisão brasileira da VATSIM. Recursos para pilotos e controladores, eventos e uma comunidade conectada pela aviação virtual.",
    alternates: {
      languages: {
        "pt-BR": assetPath("/pt-br/"),
        en: assetPath("/en/"),
      },
    },
    openGraph: {
      type: "website",
      siteName: "VATBRZ",
      locale: isEn ? "en_US" : "pt_BR",
      images: [
        {
          url: assetPath("/assets/og-home.jpg"),
          width: 1200,
          height: 630,
          alt: isEn
            ? "Virtual aviation in Brazil"
            : "Aviação virtual no Brasil",
        },
      ],
    },
  };
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!["pt-br", "en"].includes(lang)) notFound();
  return (
    <html
      lang={lang === "pt-br" ? "pt-BR" : "en"}
      data-theme="light"
      suppressHydrationWarning
    >
      <body className={`${bodyFont.variable} ${displayFont.variable}`}>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var t=localStorage.getItem('vatbrz-theme');if(t==='dark'||t==='light')document.documentElement.dataset.theme=t}catch(e){}})()",
          }}
        />
        <a href="#main-content" className="skip-link">
          {lang === "en" ? "Skip to content" : "Pular para o conteúdo"}
        </a>
        <NavBar lang={lang} />
        {children}
        <Footer lang={lang} />
      </body>
    </html>
  );
}
