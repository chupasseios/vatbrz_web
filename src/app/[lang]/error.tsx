"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getDictionarySync } from "@/lib/i18n";

export default function LangError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const pathname = usePathname();
  const lang = pathname?.startsWith("/en") ? "en" : "pt-br";
  const copy = getDictionarySync(lang).common.errorPage;

  return (
    <main id="main-content" className="container page-body">
      <div className="empty-state" role="alert">
        <span className="eyebrow">VATBRZ</span>
        <h1>{copy.title}</h1>
        <p>{copy.description}</p>
        <div className="event-actions" style={{ justifyContent: "center" }}>
          <button type="button" className="button" onClick={() => reset()}>
            {copy.retry}
          </button>
          <Link className="button button-secondary" href={`/${lang}/`}>
            {copy.backToHome}
          </Link>
        </div>
      </div>
    </main>
  );
}
