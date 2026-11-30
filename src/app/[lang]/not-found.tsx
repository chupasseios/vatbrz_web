import Link from "next/link";
import { getDictionarySync } from "@/lib/i18n";

export default function NotFound() {
  const pt = getDictionarySync("pt-br").common.notFoundPage;
  const en = getDictionarySync("en").common.notFoundPage;
  return (
    <main id="main-content" className="container page-body">
      <div className="empty-state">
        <span className="eyebrow">{pt.eyebrow}</span>
        <h1>{pt.title}</h1>
        <p>
          {pt.description} / {en.description}
        </p>
        <div className="event-actions" style={{ justifyContent: "center" }}>
          <Link className="button" href="/pt-br/">
            {pt.homeLabel}
          </Link>
          <Link className="button button-secondary" href="/en/">
            {en.homeLabel}
          </Link>
        </div>
      </div>
    </main>
  );
}
