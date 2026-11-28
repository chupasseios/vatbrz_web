import Link from "next/link";
import { assetPath } from "@/lib/base-path";

export default function RootRedirectPage() {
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
        <span className="eyebrow">VATBRZ · VATSIM BRASIL</span>
        <h1>Escolha seu idioma / Choose your language</h1>
        <p>
          Redirecionando para o portal da divisão brasileira da VATSIM. Se não
          for redirecionado automaticamente, selecione um idioma abaixo.
        </p>
        <div className="event-actions" style={{ justifyContent: "center" }}>
          <Link className="button" href="/pt-br/">
            Português (Brasil)
          </Link>
          <Link className="button button-secondary" href="/en/">
            English
          </Link>
        </div>
      </div>
    </main>
  );
}
