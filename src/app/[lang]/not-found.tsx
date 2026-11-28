import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main-content" className="container page-body">
      <div className="empty-state">
        <span className="eyebrow">404 · VATBRZ</span>
        <h1>Fora da rota.</h1>
        <p>Esta página não foi encontrada. / This page could not be found.</p>
        <div className="event-actions" style={{ justifyContent: "center" }}>
          <Link className="button" href="/pt-br/">
            Voltar ao início (PT-BR)
          </Link>
          <Link className="button button-secondary" href="/en/">
            Back to home (EN)
          </Link>
        </div>
      </div>
    </main>
  );
}
