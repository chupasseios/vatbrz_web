import type { Metadata } from "next";
import { PageHeading } from "@/components/PortalUI";
import AtcReportForm from "@/components/AtcReportForm";
import { t } from "@/lib/portal";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return { title: t(lang, "Reporte ATC", "ATC report") };
}

export default async function AtcReportPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return (
    <main id="main-content">
      <PageHeading
        lang={lang}
        label={t(lang, "Recursos / Reporte ATC", "Resources / ATC report")}
        title={t(
          lang,
          "Avalie um atendimento ATC",
          "Rate an ATC service",
        )}
        description={t(
          lang,
          "Registre um elogio ou aponte o que pode melhorar. Os relatos vão para a equipe de instrução da VATBRZ.",
          "Log positive feedback or report what could improve. Reports go to the VATBRZ training team.",
        )}
      />
      <div className="container page-body">
        <AtcReportForm lang={lang} />
      </div>
    </main>
  );
}
