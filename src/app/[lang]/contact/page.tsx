import Icon, { type IconName } from "@/components/Icon";
import { ActionLink, PageHeading } from "@/components/PortalUI";
import { links, t } from "@/lib/portal";
import { getDictionary } from "@/getDictionary";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return { title: t(lang, "Fale conosco", "Contact us") };
}
export default async function ContactPage({
  params,
}: {
  params: Promise<{ lang: "pt-br" | "en" }>;
}) {
  const { lang } = await params;
  const { contact } = await getDictionary(lang);
  const departments: {
    label: string;
    email: string;
    description: string;
    icon: IconName;
  }[] = [
    {
      label: t(lang, "Atendimento ao membro", "Member support"),
      email: contact.supportEmail,
      description: t(
        lang,
        "Dúvidas gerais e suporte para novos e atuais membros.",
        "General questions and support for new and existing members.",
      ),
      icon: "headset",
    },
    {
      label: t(lang, "Treinamento", "Training"),
      email: contact.trainingEmail,
      description: t(
        lang,
        "Primeiros passos, formação e desenvolvimento na rede.",
        "First steps, training and development in the network.",
      ),
      icon: "book",
    },
    {
      label: t(lang, "Operações", "Operations"),
      email: contact.opsEmail,
      description: t(
        lang,
        "Procedimentos locais e operação no espaço aéreo brasileiro.",
        "Local procedures and Brazilian airspace operations.",
      ),
      icon: "tower",
    },
    {
      label: t(lang, "Diretoria", "Leadership"),
      email: contact.directorEmail,
      description: t(
        lang,
        "Assuntos institucionais, sugestões e contato com a direção.",
        "Institutional matters, suggestions and leadership contact.",
      ),
      icon: "users",
    },
  ];
  return (
    <main id="main-content">
      <PageHeading
        lang={lang}
        label={t(lang, "Central de ajuda", "Help centre")}
        title={t(lang, "Fale com a equipe", "Contact the team")}
        description={t(
          lang,
          "Escolha o departamento certo para enviar sua dúvida, sugestão ou pedido de suporte.",
          "Pick the right department for questions, suggestions or support.",
        )}
      />
      <div className="container page-body">
        <div className="contact-grid">
          <aside className="contact-feature">
            <span className="icon-box">
              <Icon name="users" size={28} />
            </span>
            <h2>
              {t(lang, "Comunidade VATSIM", "VATSIM community")}
            </h2>
            <p>
              {t(
                lang,
                "Participe dos fóruns oficiais da VATSIM para tirar dúvidas, trocar experiências e acompanhar discussões com outros membros.",
                "Join the official VATSIM forums to ask questions, share experiences and follow discussions with other members.",
              )}
            </p>
            <ActionLink href={links.community}>
              {t(lang, "Acessar a comunidade", "Open the community")}
            </ActionLink>
            <small>
              {t(
                lang,
                "Para assuntos com a divisão, use o contato do departamento ao lado.",
                "For division matters, use the department contacts listed here.",
              )}
            </small>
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
            <h3>
              {t(
                lang,
                "Ajude a equipe a entender seu pedido.",
                "Help the team understand your request.",
              )}
            </h3>
            <p>
              {t(
                lang,
                "Ao escrever, inclua seu nome, CID e uma descrição do assunto. Nunca envie senhas.",
                "When writing, include your name, CID and a description of the issue. Never send passwords.",
              )}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
