import Image from "next/image";
import Link from "next/link";
import FlightChecklist from "./FlightChecklist";
import Icon from "./Icon";
import {
  ActionLink,
  PageHeading,
  SectionHeading,
  HelpBanner,
} from "./PortalUI";
import { assetPath } from "@/lib/base-path";
import type { Dictionary } from "@/lib/i18n";
import { links, getResources } from "@/lib/portal";

export default function CareerPage({
  lang,
  dict,
  atc = false,
}: {
  lang: string;
  dict: Dictionary;
  atc?: boolean;
}) {
  const profile = atc ? dict.career.atc : dict.career.pilot;
  const resources = getResources(lang, dict.resources.items).filter((r) =>
    atc
      ? ["atc", "charts", "weather"].includes(r.id)
      : ["charts", "weather", "prefile"].includes(r.id),
  );
  const stepHrefs = atc
    ? [links.atc, links.atc, "/" + lang + "/contact"]
    : [links.join, links.learning, "/" + lang + "/resources"];

  return (
    <main id="main-content">
      <PageHeading
        lang={lang}
        homeLabel={dict.common.breadcrumbHome}
        label={profile.label}
        title={profile.title}
        description={profile.description}
      />
      <div className="container page-body">
        <div className="career-intro">
          <div className="career-photo">
            <Image
              src={assetPath(
                atc ? "/assets/atc_home.webp" : "/assets/pilot_home.webp",
              )}
              alt={profile.photoAlt}
              fill
              preload
              loading="eager"
              sizes="(max-width: 800px) 100vw, 55vw"
            />
            <div>
              <span className="eyebrow light">{profile.photoEyebrow}</span>
              <h2>{profile.photoTitle}</h2>
              <ActionLink href={atc ? links.atc : links.prefile}>
                {profile.photoCta}
              </ActionLink>
            </div>
          </div>
          <FlightChecklist dict={dict.career.checklist} atc={atc} />
        </div>
        <section className="content-section">
          <SectionHeading
            eyebrow={dict.career.toolsEyebrow}
            title={dict.career.toolsTitle}
            action={
              <Link href={"/" + lang + "/resources"} className="text-link">
                {dict.career.viewAll}
                <Icon name="arrow" size={16} />
              </Link>
            }
          />
          <div className="resource-grid">
            {resources.map((resource) => {
              let host = dict.common.externalLink;
              try {
                host = new URL(resource.href).hostname.replace(/^www\./, "");
              } catch {}
              return (
                <a
                  className="resource-card"
                  data-category={resource.category}
                  href={resource.href}
                  key={resource.id}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="card-top">
                    <span className="icon-box">
                      <Icon name={resource.icon} size={20} />
                    </span>
                    <span className="resource-badge">
                      {resource.category === "atc"
                        ? dict.resources.categories.atc
                        : dict.resources.categories.pilot}
                    </span>
                  </div>
                  <span className="eyebrow">{resource.provider}</span>
                  <h3>{resource.title}</h3>
                  <p>{resource.description}</p>
                  <div className="resource-card-footer" aria-hidden="true">
                    <span className="resource-host">{host}</span>
                    <span className="resource-open">
                      {dict.common.open}
                      <Icon name="external" size={15} />
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        </section>
        <section className="content-section" id="primeiros-passos">
          <SectionHeading
            eyebrow={dict.career.stepsEyebrow}
            title={profile.stepsTitle}
          />
          <div className="steps-grid">
            {profile.steps.map((step, index) => {
              const href = stepHrefs[index] || "/" + lang + "/resources";
              return (
                <article className="step-card" key={step.title}>
                  <span className="step-number">0{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                  <Link
                    className="text-link"
                    href={href}
                    target={href.startsWith("https") ? "_blank" : undefined}
                    rel={
                      href.startsWith("https")
                        ? "noopener noreferrer"
                        : undefined
                    }
                  >
                    {dict.career.learnMore}
                    <Icon name="arrow" size={16} />
                  </Link>
                </article>
              );
            })}
          </div>
        </section>
        {atc && (
          <section className="operations-note panel">
            <Icon name="tower" size={29} />
            <div>
              <h3>{dict.career.atc.operationsTitle}</h3>
              <p>{dict.career.atc.operationsDescription}</p>
            </div>
            <ActionLink href={links.atc} secondary>
              {dict.career.atc.operationsCta}
            </ActionLink>
          </section>
        )}
        <HelpBanner lang={lang} dict={dict.common.helpBanner} />
      </div>
    </main>
  );
}
