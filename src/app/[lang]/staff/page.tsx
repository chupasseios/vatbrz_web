import type { Metadata } from "next";
import { getStaffData, STAFF_DATA_IS_DEMO } from "@/services/staff";
import StaffClient from "./StaffClient";
import { PageHeading, HelpBanner } from "@/components/PortalUI";
import { getDictionary } from "@/getDictionary";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  return { title: dict.meta.pages.staff };
}

export default async function StaffPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const [staffData, dict] = await Promise.all([
    getStaffData(),
    getDictionary(lang),
  ]);
  return (
    <main id="main-content">
      <PageHeading
        lang={lang}
        homeLabel={dict.common.breadcrumbHome}
        label={dict.staff.page.label}
        title={dict.staff.page.title}
        description={dict.staff.page.description}
      />
      <div className="container page-body">
        <StaffClient
          staffData={staffData}
          lang={lang}
          dict={dict.staff}
          demo={STAFF_DATA_IS_DEMO}
        />
        <HelpBanner lang={lang} dict={dict.common.helpBanner} />
      </div>
    </main>
  );
}
