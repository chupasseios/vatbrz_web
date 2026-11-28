import type { Metadata } from "next";
import { Barlow_Condensed, Manrope } from "next/font/google";
import { SITE_ORIGIN } from "@/lib/base-path";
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

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: "VATBRZ — O Brasil na sua frequência",
  description:
    "A divisão brasileira da VATSIM. Recursos para pilotos e controladores, eventos e uma comunidade conectada pela aviação virtual.",
};

export default function RootEntryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" data-theme="light" suppressHydrationWarning>
      <body className={`${bodyFont.variable} ${displayFont.variable}`}>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var t=localStorage.getItem('vatbrz-theme');if(t==='dark'||t==='light')document.documentElement.dataset.theme=t}catch(e){}})()",
          }}
        />
        {children}
      </body>
    </html>
  );
}
