import type { Metadata } from "next";
import { BriefingPageFrame } from "@/components/BriefingShell";
import PilotBriefing from "@/components/PilotBriefing";
import { getDictionary } from "@/getDictionary";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  return { title: dict.meta.pages.pilot };
}

export default async function PilotPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  return (
    <BriefingPageFrame
      lang={lang}
      homeLabel={dict.common.breadcrumbHome}
      page={dict.pilotBriefing.page}
    >
      <PilotBriefing lang={lang} dict={dict.pilotBriefing} />
    </BriefingPageFrame>
  );
}
