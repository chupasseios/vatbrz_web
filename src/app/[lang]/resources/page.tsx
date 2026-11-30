import type { Metadata } from "next";
import { Suspense } from "react";
import ResourceDirectory from "@/components/ResourceDirectory";
import { PageHeading, HelpBanner } from "@/components/PortalUI";
import { t } from "@/lib/portal";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return { title: t(lang, "Central de recursos", "Resource centre") };
}

export default async function ResourcesPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return (
    <main id="main-content">
      <PageHeading
        lang={lang}
        label={t(lang, "Central de recursos", "Resource centre")}
        title={t(
          lang,
          "Recursos para voo e controle",
          "Flying and controlling resources",
        )}
        description={t(
          lang,
          "Cartas, meteorologia, plano de voo, manuais ATC e links úteis da rede.",
          "Charts, weather, flight planning, ATC manuals and useful network links.",
        )}
      />
      <div className="container page-body">
        <Suspense
          fallback={
            <div className="empty-state" aria-busy="true">
              <span className="eyebrow">VATBRZ</span>
              <p role="status">
                {t(lang, "Carregando recursos…", "Loading resources…")}
              </p>
            </div>
          }
        >
          <ResourceDirectory lang={lang} />
        </Suspense>
        <HelpBanner lang={lang} />
      </div>
    </main>
  );
}
