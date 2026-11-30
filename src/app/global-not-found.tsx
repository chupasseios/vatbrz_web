import type { Metadata } from "next";
import { assetPath, BASE_PATH } from "@/lib/base-path";
import { fontVariables } from "@/lib/fonts";
import { getDictionarySync } from "@/lib/i18n";
import "./globals.css";

const ptDict = getDictionarySync("pt-br");
const enDict = getDictionarySync("en");

export const metadata: Metadata = {
  title: ptDict.meta.pages.notFound,
  description: `${ptDict.meta.pages.notFoundDescription} / ${enDict.meta.pages.notFoundDescription}`,
};

export default function GlobalNotFound() {
  const ptUrl = assetPath("/pt-br/");
  const enUrl = assetPath("/en/");
  const normalizeLocaleScript = `(function(){try{var base=${JSON.stringify(BASE_PATH)};var p=window.location.pathname;var rel=base&&p.indexOf(base)===0?p.slice(base.length):p;var m=rel.match(/^\\/(pt-br|en)(\\/.*)?$/i);if(m&&m[1]!==m[1].toLowerCase()){window.location.replace(base+'/'+m[1].toLowerCase()+(m[2]||'/')+window.location.search+window.location.hash)}}catch(e){}})();`;

  return (
    <html lang="pt-BR" className={fontVariables} suppressHydrationWarning>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var t=localStorage.getItem('vatbrz-theme');if(t==='dark'||t==='light')document.documentElement.dataset.theme=t}catch(e){}})();" +
              normalizeLocaleScript,
          }}
        />
        <main id="main-content" className="container page-body">
          <div className="empty-state">
            <span className="eyebrow">{ptDict.common.notFoundPage.eyebrow}</span>
            <h1>{ptDict.common.notFoundPage.title}</h1>
            <p>
              {ptDict.common.notFoundPage.description} /{" "}
              {enDict.common.notFoundPage.description}
            </p>
            <div className="event-actions" style={{ justifyContent: "center" }}>
              <a className="button" href={ptUrl}>
                {ptDict.common.notFoundPage.homeLabel}
              </a>
              <a className="button button-secondary" href={enUrl}>
                {enDict.common.notFoundPage.homeLabel}
              </a>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
