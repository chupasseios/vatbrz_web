"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function LangError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const pathname = usePathname();
  const isEn = pathname?.startsWith("/en");
  return (
    <main id="main-content" className="container page-body">
      <div className="empty-state" role="alert">
        <span className="eyebrow">VATBRZ</span>
        <h1>
          {isEn
            ? "Something went wrong."
            : "Algo inesperado aconteceu."}
        </h1>
        <p>
          {isEn
            ? "We could not display this section right now. Try reloading or return to the home page."
            : "Não foi possível exibir esta seção agora. Tente novamente ou volte à página inicial."}
        </p>
        <div className="event-actions" style={{ justifyContent: "center" }}>
          <button type="button" className="button" onClick={() => reset()}>
            {isEn ? "Try again" : "Tentar novamente"}
          </button>
          <Link
            className="button button-secondary"
            href={isEn ? "/en/" : "/pt-br/"}
          >
            {isEn ? "Back to home" : "Voltar ao início"}
          </Link>
        </div>
      </div>
    </main>
  );
}
