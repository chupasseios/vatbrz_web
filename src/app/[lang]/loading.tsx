import { getDictionarySync } from "@/lib/i18n";

export default function Loading() {
  const pt = getDictionarySync("pt-br").common.loading;
  const en = getDictionarySync("en").common.loading;
  return (
    <main id="main-content" className="container page-body" aria-busy="true">
      <div className="empty-state">
        <span className="eyebrow">VATBRZ</span>
        <p role="status">
          {pt} / {en}
        </p>
      </div>
    </main>
  );
}
