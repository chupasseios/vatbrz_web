import Link from "next/link";
import Icon from "./Icon";
import type { Dictionary } from "@/lib/i18n";

export function ActionLink({
  href,
  children,
  secondary = false,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  secondary?: boolean;
  className?: string;
}) {
  const external = href.startsWith("https://");
  return (
    <Link
      className={"button " + (secondary ? "button-secondary " : "") + className}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
    >
      {children}
      <Icon name={external ? "external" : "arrow"} size={17} />
    </Link>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  children,
  action,
}: {
  eyebrow?: string;
  title: string;
  children?: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <div className="section-heading">
      <div>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2>{title}</h2>
        {children && <p>{children}</p>}
      </div>
      {action}
    </div>
  );
}

export function PageHeading({
  lang,
  homeLabel,
  label,
  title,
  description,
}: {
  lang: string;
  homeLabel: string;
  label: string;
  title: string;
  description: string;
}) {
  return (
    <header className="page-heading">
      <div className="container">
        <div className="breadcrumb">
          <Link href={"/" + lang}>{homeLabel}</Link>
          <Icon name="chevron" size={13} />
          <span>{label}</span>
        </div>
        <div className="page-heading-row">
          <div>
            <span className="eyebrow">{label}</span>
            <h1>{title}</h1>
            <p>{description}</p>
          </div>
        </div>
      </div>
    </header>
  );
}

export function HelpBanner({
  lang,
  dict,
}: {
  lang: string;
  dict: Dictionary["common"]["helpBanner"];
}) {
  return (
    <aside className="help-banner">
      <div className="icon-box">
        <Icon name="headset" size={25} />
      </div>
      <div>
        <h3>{dict.title}</h3>
        <p>{dict.description}</p>
      </div>
      <ActionLink href={"/" + lang + "/contact"} secondary>
        {dict.cta}
      </ActionLink>
    </aside>
  );
}
