import type { Metadata } from "next";
import EventsClient from "./EventsClient";
import { PageHeading, HelpBanner } from "@/components/PortalUI";
import { t } from "@/lib/portal";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return { title: t(lang, "Agenda de eventos", "Events calendar") };
}

export default async function EventsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return (
    <main id="main-content">
      <PageHeading
        lang={lang}
        label={t(lang, "Agenda de eventos", "Events calendar")}
        title={t(
          lang,
          "Próximos eventos da divisão",
          "Upcoming division events",
        )}
        description={t(
          lang,
          "Veja os próximos voos em grupo e eventos com controle publicados na VATSIM Brasil.",
          "See upcoming group flights and staffed events published by VATSIM Brazil.",
        )}
      />
      <div className="container page-body">
        <EventsClient lang={lang} />
        <HelpBanner lang={lang} />
      </div>
    </main>
  );
}
