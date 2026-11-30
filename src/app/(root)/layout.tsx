import type { Metadata } from "next";
import { SITE_ORIGIN } from "@/lib/base-path";
import { fontVariables } from "@/lib/fonts";
import "../globals.css";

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
    <html
      lang="pt-BR"
      className={fontVariables}
      data-theme="light"
      suppressHydrationWarning
    >
      <body>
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
