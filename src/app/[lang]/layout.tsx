import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import HtmlLangSync from "@/components/HtmlLangSync";
import NavBar from "@/components/NavBar";
import { assetPath, SITE_ORIGIN } from "@/lib/base-path";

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
        ? "VATBRZ | Brazil on your frequency"
        : "VATBRZ | O Brasil na sua frequência",
      template: "%s | VATBRZ",
    },
    description: isEn
      ? "The Brazilian division of VATSIM. Resources for pilots and controllers, division events and virtual aviation community."
      : "A divisão brasileira da VATSIM. Recursos para pilotos e controladores, eventos da divisão e comunidade de aviação virtual.",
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
    <>
      <HtmlLangSync lang={lang} />
      <a href="#main-content" className="skip-link">
        {lang === "en" ? "Skip to content" : "Pular para o conteúdo"}
      </a>
      <NavBar lang={lang} />
      {children}
      <Footer lang={lang} />
    </>
  );
}
