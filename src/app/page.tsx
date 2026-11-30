import Link from "next/link";
import { assetPath } from "@/lib/base-path";
import { getDictionarySync } from "@/lib/i18n";

export default function RootRedirectPage() {
  const pt = getDictionarySync("pt-br").common.rootRedirect;
  const en = getDictionarySync("en").common.rootRedirect;
  const ptUrl = assetPath("/pt-br/");
  const enUrl = assetPath("/en/");
  const redirectScript = `(function(){try{var langs=navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||''];var target=${JSON.stringify(ptUrl)};for(var i=0;i<langs.length;i++){var l=String(langs[i]||'').toLowerCase();if(l.indexOf('pt')===0){target=${JSON.stringify(ptUrl)};break}if(l.indexOf('en')===0){target=${JSON.stringify(enUrl)};break}}window.location.replace(target+window.location.search+window.location.hash)}catch(e){window.location.replace(${JSON.stringify(ptUrl)})}})();`;

  return (
    <main id="main-content" className="container page-body">
      <script dangerouslySetInnerHTML={{ __html: redirectScript }} />
      <noscript>
        <meta httpEquiv="refresh" content={`0;url=${ptUrl}`} />
      </noscript>
      <div className="empty-state">
        <span className="eyebrow">{pt.eyebrow}</span>
        <h1>
          {pt.title} / {en.title}
        </h1>
        <p>{pt.description}</p>
        <div className="event-actions" style={{ justifyContent: "center" }}>
          <Link className="button" href="/pt-br/">
            {pt.languageLabel}
          </Link>
          <Link className="button button-secondary" href="/en/">
            {en.languageLabel}
          </Link>
        </div>
      </div>
    </main>
  );
}
