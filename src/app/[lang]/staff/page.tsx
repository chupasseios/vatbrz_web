import { getStaffData, STAFF_DATA_IS_DEMO } from "@/services/staff";
import StaffClient from "./StaffClient";
import { PageHeading, HelpBanner } from "@/components/PortalUI";
import { t } from "@/lib/portal";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return { title: t(lang, "Nossa equipe", "Our team") };
}
export default async function StaffPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const staffData = await getStaffData();
  return (
    <main id="main-content">
      <PageHeading
        lang={lang}
        label={t(lang, "Nossa equipe", "Our team")}
        title={t(
          lang,
          "Quem organiza a divisão",
          "Who runs the division",
        )}
        description={t(
          lang,
          "Veja os departamentos da VATBRZ, o papel de cada área e como falar com a equipe.",
          "See VATBRZ departments, what each team handles and how to reach them.",
        )}
      />
      <div className="container page-body">
        <StaffClient
          staffData={staffData}
          lang={lang}
          demo={STAFF_DATA_IS_DEMO}
        />
        <HelpBanner lang={lang} />
      </div>
    </main>
  );
}
