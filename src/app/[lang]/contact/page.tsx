import type { Metadata } from "next";
import Icon, { type IconName } from "@/components/Icon";
import { ActionLink, PageHeading } from "@/components/PortalUI";
import { getDictionary } from "@/getDictionary";
import { links } from "@/lib/portal";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  return { title: dict.meta.pages.contact };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ lang: "pt-br" | "en" }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const { contact } = dict;
  const departments: {
    label: string;
    email: string;
    description: string;
    icon: IconName;
  }[] = [
    {
      label: contact.departments.support.label,
      email: contact.supportEmail,
      description: contact.departments.support.description,
      icon: "headset",
    },
    {
      label: contact.departments.training.label,
      email: contact.trainingEmail,
      description: contact.departments.training.description,
      icon: "book",
    },
    {
      label: contact.departments.ops.label,
      email: contact.opsEmail,
      description: contact.departments.ops.description,
      icon: "tower",
    },
    {
      label: contact.departments.director.label,
      email: contact.directorEmail,
      description: contact.departments.director.description,
      icon: "users",
    },
  ];

  return (
    <main id="main-content">
      <PageHeading
        lang={lang}
        homeLabel={dict.common.breadcrumbHome}
        label={contact.page.label}
        title={contact.page.title}
        description={contact.page.description}
      />
      <div className="container page-body">
        <div className="contact-grid">
          <aside className="contact-feature">
            <span className="icon-box">
              <Icon name="users" size={28} />
            </span>
            <h2>{contact.community.title}</h2>
            <p>{contact.community.description}</p>
            <ActionLink href={links.community}>
              {contact.community.cta}
            </ActionLink>
            <small>{contact.community.note}</small>
          </aside>
          <div className="contact-cards">
            {departments.map((d) => (
              <article className="contact-card panel" key={d.email}>
                <span className="icon-box">
                  <Icon name={d.icon} />
                </span>
                <h3>{d.label}</h3>
                <p>{d.description}</p>
                <a href={"mailto:" + d.email}>
                  {d.email}
                  <Icon name="external" size={13} />
                </a>
              </article>
            ))}
          </div>
        </div>
        <div className="help-banner">
          <span className="icon-box">
            <Icon name="mail" />
          </span>
          <div>
            <h3>{contact.tips.title}</h3>
            <p>{contact.tips.description}</p>
          </div>
        </div>
      </div>
    </main>
  );
}
