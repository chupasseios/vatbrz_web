import type { Metadata } from "next";
import CareerPage from "@/components/CareerPage";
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
  return <CareerPage lang={lang} dict={dict} />;
}
