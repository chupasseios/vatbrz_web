import type { Metadata } from "next";
import { BASE_PATH, SITE_ORIGIN } from "@/lib/base-path";
import { fontVariables } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: "VATBRZ | O Brasil na sua frequência",
  description:
    "A divisão brasileira da VATSIM. Recursos para pilotos e controladores, eventos e comunidade de aviação virtual.",
};

const bootScript = `(function(){try{var t=localStorage.getItem('vatbrz-theme');if(t==='dark'||t==='light'){document.documentElement.dataset.theme=t}var base=${JSON.stringify(BASE_PATH)};var p=window.location.pathname;var rel=base&&p.indexOf(base)===0?p.slice(base.length):p;if(rel==='/en'||rel.indexOf('/en/')===0){document.documentElement.lang='en'}}catch(e){}})()`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={fontVariables} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        {children}
      </body>
    </html>
  );
}
