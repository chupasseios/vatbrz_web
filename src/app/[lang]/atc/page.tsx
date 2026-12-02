import type { Metadata } from "next";
import AtcBriefing from "@/components/AtcBriefing";
import { BriefingPageFrame } from "@/components/BriefingShell";
import { getDictionary } from "@/getDictionary";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  return { title: dict.meta.pages.atc };
}

export default async function AtcPage({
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
      page={dict.atcBriefing.page}
    >
      <AtcBriefing lang={lang} dict={dict.atcBriefing} />
    </BriefingPageFrame>
  );
}
