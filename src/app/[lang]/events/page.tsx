import type { Metadata } from "next";
import EventsClient from "./EventsClient";
import { PageHeading, HelpBanner } from "@/components/PortalUI";
import { getDictionary } from "@/getDictionary";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  return { title: dict.meta.pages.events };
}

export default async function EventsPage({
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
        label={dict.events.page.label}
        title={dict.events.page.title}
        description={dict.events.page.description}
      />
      <div className="container page-body">
        <EventsClient lang={lang} dict={dict.events} />
        <HelpBanner lang={lang} dict={dict.common.helpBanner} />
      </div>
    </main>
  );
}
