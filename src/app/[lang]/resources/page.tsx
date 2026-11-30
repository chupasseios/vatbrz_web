import type { Metadata } from "next";
import { Suspense } from "react";
import ResourceDirectory from "@/components/ResourceDirectory";
import { PageHeading, HelpBanner } from "@/components/PortalUI";
import { getDictionary } from "@/getDictionary";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  return { title: dict.meta.pages.resources };
}

export default async function ResourcesPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const common = {
    open: dict.common.open,
    access: dict.common.access,
    onThisPortal: dict.common.onThisPortal,
    externalLink: dict.common.externalLink,
  };

  return (
    <main id="main-content">
      <PageHeading
        lang={lang}
        homeLabel={dict.common.breadcrumbHome}
        label={dict.resources.page.label}
        title={dict.resources.page.title}
        description={dict.resources.page.description}
      />
      <div className="container page-body">
        <Suspense
          fallback={
            <div className="empty-state" aria-busy="true">
              <span className="eyebrow">VATBRZ</span>
              <p role="status">{dict.resources.page.loading}</p>
            </div>
          }
        >
          <ResourceDirectory
            lang={lang}
            dict={dict.resources}
            common={common}
          />
        </Suspense>
        <HelpBanner lang={lang} dict={dict.common.helpBanner} />
      </div>
    </main>
  );
}
