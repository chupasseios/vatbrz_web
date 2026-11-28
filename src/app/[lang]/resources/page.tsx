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
        title={t(lang, "Tudo a bordo.", "Everything on board.")}
        description={t(
          lang,
          "Suas ferramentas de voo e controle, organizadas em um só lugar.",
          "Your flying and controlling tools, organised in one place.",
        )}
        icon="compass"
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
