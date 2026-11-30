import Image from "next/image";
import Link from "next/link";
import HeroStartLink from "@/components/HeroStartLink";
import Icon from "@/components/Icon";
import NetworkPanel from "@/components/NetworkPanel";
import { ActionLink, SectionHeading } from "@/components/PortalUI";
import { getDictionary } from "@/getDictionary";
import { assetPath } from "@/lib/base-path";
import { links } from "@/lib/portal";

export default async function Home({
  params,
}: {
  params: Promise<{ lang: "pt-br" | "en" }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const { hero, start, network, community, faq } = dict.home;

  return (
    <main id="main-content">
      <section className="home-hero">
        <div className="hero-photo">
          <Image
            src={assetPath("/assets/pilot_home.webp")}
            alt={hero.imageAlt}
            fill
            preload
            loading="eager"
            sizes="100vw"
          />
        </div>
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="eyebrow light">
              <Image
                src={assetPath("/assets/flag_brasil.svg")}
                alt=""
                width={20}
                height={14}
                className="brazil-flag"
                aria-hidden="true"
              />
              {hero.eyebrow}
            </span>
            <h1>
              {hero.titleLine1}
              <br />
              <em>{hero.titleEmphasis}</em>
            </h1>
            <p>{hero.description}</p>
            <div className="hero-actions">
              <ActionLink href={links.join}>{hero.primaryCta}</ActionLink>
              <HeroStartLink className="hero-text-link" targetId="comecar">
                {hero.secondaryCta}
                <Icon
                  name="arrow"
                  size={17}
                  style={{ transform: "rotate(90deg)" }}
                />
              </HeroStartLink>
            </div>
          </div>
        </div>
      </section>
      <div className="container main-sections">
        <section className="start-section" id="comecar">
          <SectionHeading
            eyebrow={start.eyebrow}
            title={start.title}
            action={
              <Link className="text-link" href={"/" + lang + "/resources"}>
                {start.action}
                <Icon name="arrow" size={17} />
              </Link>
            }
          >
            {start.description}
          </SectionHeading>
          <div className="journey-grid">
            <Link
              className="journey-card pilot-card"
              href={"/" + lang + "/piloto"}
            >
              <div className="journey-visual">
                <Image
                  src={assetPath("/assets/pilot_home.webp")}
                  alt=""
                  fill
                  sizes="(max-width: 800px) 100vw, 50vw"
                />
                <span className="visual-tag">
                  <Icon name="plane" size={15} />
                  {start.pilot.tag}
                </span>
              </div>
              <div className="journey-copy">
                <span className="eyebrow">{start.pilot.eyebrow}</span>
                <h3>{start.pilot.title}</h3>
                <p>{start.pilot.description}</p>
                <ol className="journey-steps">
                  {start.pilot.steps.map((step, index) => (
                    <li key={step}>
                      <span className="journey-step-index">0{index + 1}</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
                <span className="journey-cta">
                  <span>{start.pilot.cta}</span>
                  <Icon name="arrow" size={17} />
                </span>
              </div>
            </Link>
            <Link className="journey-card atc-card" href={"/" + lang + "/atc"}>
              <div className="journey-visual">
                <Image
                  src={assetPath("/assets/atc_home.webp")}
                  alt=""
                  fill
                  sizes="(max-width: 800px) 100vw, 50vw"
                />
                <span className="visual-tag">
                  <Icon name="tower" size={15} />
                  {start.atc.tag}
                </span>
              </div>
              <div className="journey-copy">
                <span className="eyebrow">{start.atc.eyebrow}</span>
                <h3>{start.atc.title}</h3>
                <p>{start.atc.description}</p>
                <ol className="journey-steps">
                  {start.atc.steps.map((step, index) => (
                    <li key={step}>
                      <span className="journey-step-index">0{index + 1}</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
                <span className="journey-cta">
                  <span>{start.atc.cta}</span>
                  <Icon name="arrow" size={17} />
                </span>
              </div>
            </Link>
          </div>
          <div className="journey-help-strip">
            <span className="journey-help-label">{start.helpLabel}</span>
            <div className="journey-help-links">
              <a href="#faq">
                <Icon name="book" size={15} />
                {start.helpFaq}
              </a>
              <Link href={"/" + lang + "/contact"}>
                <Icon name="headset" size={15} />
                {start.helpContact}
              </Link>
              <a
                href={links.community}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="users" size={15} />
                {start.helpCommunity}
              </a>
            </div>
          </div>
        </section>
        <NetworkPanel dict={network} />
        <section className="community-grid">
          <div className="community-feature">
            <span className="eyebrow">{community.eyebrow}</span>
            <h2>
              {community.titleLine1}
              <br />
              {community.titleLine2}
            </h2>
            <p>{community.description}</p>
            <ActionLink href={"/" + lang + "/events"}>
              {community.cta}
            </ActionLink>
            <div className="event-strip">
              <span className="mono">DEP</span>
              <span className="route-line" />
              <Icon name="plane" size={23} />
              <span className="route-line" />
              <span className="mono">ARR</span>
            </div>
          </div>
          <div className="welcome-panel">
            <span className="icon-box">
              <Icon name="headset" size={26} />
            </span>
            <h3>{community.welcomeTitle}</h3>
            <p>{community.welcomeDescription}</p>
            <Link
              href={"/" + lang + "/piloto#primeiros-passos"}
              className="list-link"
            >
              {community.startFlying}
              <Icon name="arrow" size={18} />
            </Link>
            <Link
              href={"/" + lang + "/atc#primeiros-passos"}
              className="list-link"
            >
              {community.startControlling}
              <Icon name="arrow" size={18} />
            </Link>
            <a
              href={links.community}
              target="_blank"
              rel="noopener noreferrer"
              className="list-link"
            >
              {community.forums}
              <Icon name="external" size={16} />
            </a>
          </div>
        </section>
        <section className="faq-section" id="faq">
          <div>
            <span className="eyebrow">{faq.eyebrow}</span>
            <h2>{faq.title}</h2>
            <p>{faq.description}</p>
            <Link className="text-link" href={"/" + lang + "/contact"}>
              {faq.helpLink}
              <Icon name="arrow" size={17} />
            </Link>
          </div>
          <div className="faq-list">
            {faq.items.map(({ question, answer }) => (
              <details key={question}>
                <summary>
                  {question}
                  <span aria-hidden="true">+</span>
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
