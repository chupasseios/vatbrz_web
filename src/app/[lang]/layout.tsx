import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import HtmlLangSync from "@/components/HtmlLangSync";
import NavBar from "@/components/NavBar";
import { getDictionary } from "@/getDictionary";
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
  const dict = await getDictionary(lang);
  return {
    metadataBase: new URL(SITE_ORIGIN),
    title: {
      default: dict.meta.defaultTitle,
      template: dict.meta.titleTemplate,
    },
    description: dict.meta.description,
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
          url: assetPath("/assets/home_hero.webp"),
          width: 1920,
          height: 1080,
          alt: dict.meta.ogAlt,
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
  const dict = await getDictionary(lang);
  return (
    <>
      <HtmlLangSync lang={lang} />
      <a href="#main-content" className="skip-link">
        {dict.common.skipToContent}
      </a>
      <NavBar
        lang={lang}
        dict={dict.nav}
        resourceItems={dict.resources.items}
      />
      {children}
      <Footer lang={lang} dict={dict.footer} />
    </>
  );
}
