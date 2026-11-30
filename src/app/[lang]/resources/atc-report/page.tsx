import type { Metadata } from "next";
import { PageHeading } from "@/components/PortalUI";
import AtcReportForm from "@/components/AtcReportForm";
import { getDictionary } from "@/getDictionary";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  return { title: dict.meta.pages.atcReport };
}

export default async function AtcReportPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  return (
    <main id="main-content">
      <PageHeading
        lang={lang}
        homeLabel={dict.common.breadcrumbHome}
        label={dict.atcReport.page.label}
        title={dict.atcReport.page.title}
        description={dict.atcReport.page.description}
      />
      <div className="container page-body">
        <AtcReportForm
          lang={lang}
          dict={dict.atcReport}
          pickers={dict.pickers}
        />
      </div>
    </main>
  );
}
