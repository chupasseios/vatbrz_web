import type { Metadata } from "next";
import Image from "next/image";
import Icon from "@/components/Icon";
import BrandPalette from "@/components/BrandPalette";
import { PageHeading, SectionHeading, HelpBanner } from "@/components/PortalUI";
import { getDictionary } from "@/getDictionary";
import { assetPath } from "@/lib/base-path";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  return { title: dict.meta.pages.branding };
}

export default async function BrandingPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const { branding } = dict;
  const logos = [
    {
      file: "vatbrz_logodark",
      label: branding.files.dark,
      bg: "#eff4f7",
    },
    {
      file: "vatbrz_logowhite",
      label: branding.files.white,
      bg: "#050A2D",
    },
    {
      file: "vatbrz_logoblue",
      label: branding.files.blue,
      bg: "#fff",
    },
  ];

  return (
    <main id="main-content">
      <PageHeading
        lang={lang}
        homeLabel={dict.common.breadcrumbHome}
        label={branding.page.label}
        title={branding.page.title}
        description={branding.page.description}
      />
      <div className="container page-body">
        <section className="brand-showcase">
          <div className="brand-hero">
            <Image
              src={assetPath("/logos/vatbrz_logowhite.svg")}
              alt="VATBRZ"
              width={350}
              height={116}
              preload
              loading="eager"
            />
          </div>
          <div className="brand-story">
            <span className="eyebrow">{branding.story.eyebrow}</span>
            <h2>{branding.story.title}</h2>
            <p>{branding.story.description}</p>
          </div>
        </section>
        <section className="content-section">
          <SectionHeading
            eyebrow={branding.files.eyebrow}
            title={branding.files.title}
          >
            {branding.files.description}
          </SectionHeading>
          <div className="logo-grid">
            {logos.map((logo) => (
              <article className="logo-card panel" key={logo.file}>
                <div className="logo-preview" style={{ background: logo.bg }}>
                  <Image
                    src={assetPath("/logos/" + logo.file + ".svg")}
                    alt={logo.label}
                    width={210}
                    height={70}
                  />
                </div>
                <div className="logo-card-info">
                  <h3>{logo.label}</h3>
                  <div className="logo-downloads">
                    {["svg", "png"].map((ext) => (
                      <a
                        key={ext}
                        href={assetPath("/logos/" + logo.file + "." + ext)}
                        download
                      >
                        <Icon name="download" size={14} />
                        {ext.toUpperCase()}
                        <span className="sr-only">: {logo.label}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="content-section">
          <SectionHeading
            eyebrow={branding.palette.eyebrow}
            title={branding.palette.title}
          >
            {branding.palette.description}
          </SectionHeading>
          <BrandPalette dict={branding.palette} />
        </section>
        <section className="content-section">
          <SectionHeading title={branding.guidelines.title} />
          <div className="brand-guidelines">
            {branding.guidelines.items.map(({ title, description }) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </section>
        <HelpBanner lang={lang} dict={dict.common.helpBanner} />
      </div>
    </main>
  );
}
