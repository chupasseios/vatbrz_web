import type { Metadata } from "next";
import { Barlow_Condensed, Manrope } from "next/font/google";
import { assetPath, BASE_PATH } from "@/lib/base-path";
import "./globals.css";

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
  title: "404 · Fora da rota | VATBRZ",
  description:
    "Esta página não foi encontrada. / This page could not be found.",
};

export default function GlobalNotFound() {
  const ptUrl = assetPath("/pt-br/");
  const enUrl = assetPath("/en/");
  const normalizeLocaleScript = `(function(){try{var base=${JSON.stringify(BASE_PATH)};var p=window.location.pathname;var rel=base&&p.indexOf(base)===0?p.slice(base.length):p;var m=rel.match(/^\\/(pt-br|en)(\\/.*)?$/i);if(m&&m[1]!==m[1].toLowerCase()){window.location.replace(base+'/'+m[1].toLowerCase()+(m[2]||'/')+window.location.search+window.location.hash)}}catch(e){}})();`;

  return (
    <html lang="pt-BR" data-theme="light" suppressHydrationWarning>
      <body className={`${bodyFont.variable} ${displayFont.variable}`}>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var t=localStorage.getItem('vatbrz-theme');if(t==='dark'||t==='light')document.documentElement.dataset.theme=t}catch(e){}})();" +
              normalizeLocaleScript,
          }}
        />
        <main id="main-content" className="container page-body">
          <div className="empty-state">
            <span className="eyebrow">404 · VATBRZ</span>
            <h1>Fora da rota.</h1>
            <p>
              Esta página não foi encontrada. / This page could not be found.
            </p>
            <div className="event-actions" style={{ justifyContent: "center" }}>
              <a className="button" href={ptUrl}>
                Voltar ao início (PT-BR)
              </a>
              <a className="button button-secondary" href={enUrl}>
                Back to home (EN)
              </a>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
