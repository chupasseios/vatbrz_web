import Image from "next/image";
import Link from "next/link";
import HeroStartLink from "@/components/HeroStartLink";
import Icon from "@/components/Icon";
import NetworkPanel from "@/components/NetworkPanel";
import { ActionLink, SectionHeading } from "@/components/PortalUI";
import { assetPath } from "@/lib/base-path";
import { links, t } from "@/lib/portal";
import { getDictionary } from "@/getDictionary";
export default async function Home({
  params,
}: {
  params: Promise<{ lang: "pt-br" | "en" }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  return (
    <main id="main-content">
      <section className="home-hero">
        <div className="hero-photo">
          <Image
            src={assetPath("/assets/pilot_home.webp")}
            alt={t(
              lang,
              "Vista do cockpit alinhado à pista em um simulador de voo",
              "Cockpit view lined up with the runway in a flight simulator",
            )}
            fill
            priority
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
              {t(lang, "BEM-VINDO À VATSIM BRASIL", "WELCOME TO VATSIM BRAZIL")}
            </span>
            <h1>
              {t(lang, "O Brasil na sua", "Brazil on your")}
              <br />
              <em>{t(lang, "frequência.", "frequency.")}</em>
            </h1>
            <p>
              {t(
                lang,
                "Cada voo, uma nova conexão. Pilotos e controladores unidos para dar vida ao espaço aéreo brasileiro.",
                "Every flight, a new connection. Pilots and controllers bringing Brazilian airspace to life.",
              )}
            </p>
            <div className="hero-actions">
              <ActionLink href={links.join}>
                {t(lang, "Cadastre-se grátis", "Sign up for free")}
              </ActionLink>
              <HeroStartLink className="hero-text-link" targetId="comecar">
                {t(lang, "Comece agora", "Start now")}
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
            eyebrow={t(lang, "SEU LUGAR NA REDE", "YOUR PLACE IN THE NETWORK")}
            title={t(
              lang,
              "O mesmo céu. A sua escolha.",
              "One sky. Your choice.",
            )}
            action={
              <Link className="text-link" href={"/" + lang + "/resources"}>
                {t(lang, "Todos os recursos", "All resources")}
                <Icon name="arrow" size={17} />
              </Link>
            }
          >
            {t(
              lang,
              "Escolha como quer participar da VATSIM Brasil.",
              "Choose how you want to take part in VATSIM Brazil.",
            )}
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
                  PILOT BRIEFING
                </span>
              </div>
              <div className="journey-copy">
                <span className="eyebrow">
                  {t(lang, "PARA PILOTOS", "FOR PILOTS")}
                </span>
                <h3>
                  {t(lang, "Voar no céu do Brasil", "Fly Brazilian skies")}
                </h3>
                <p>
                  {t(
                    lang,
                    "Planejamento, cartas reais e fonia com controladores online em todo o país.",
                    "Flight planning, real charts and live ATC across the country.",
                  )}
                </p>
                <ol className="journey-steps">
                  <li>
                    <span className="journey-step-index">01</span>
                    <span>
                      {t(
                        lang,
                        "Crie sua conta gratuita na VATSIM",
                        "Create your free VATSIM account",
                      )}
                    </span>
                  </li>
                  <li>
                    <span className="journey-step-index">02</span>
                    <span>
                      {t(
                        lang,
                        "Conecte o simulador com vPilot, xPilot ou Swift",
                        "Connect your sim with vPilot, xPilot or Swift",
                      )}
                    </span>
                  </li>
                  <li>
                    <span className="journey-step-index">03</span>
                    <span>
                      {t(
                        lang,
                        "Consulte as cartas, envie o plano e decole",
                        "Review charts, file your plan and take off",
                      )}
                    </span>
                  </li>
                </ol>
                <span className="journey-cta">
                  <span>
                    {t(lang, "Explorar área do piloto", "Explore the pilot hub")}
                  </span>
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
                  ATC OPERATIONS
                </span>
              </div>
              <div className="journey-copy">
                <span className="eyebrow">
                  {t(lang, "PARA CONTROLADORES", "FOR CONTROLLERS")}
                </span>
                <h3>
                  {t(
                    lang,
                    "Controlar o espaço aéreo",
                    "Control Brazilian airspace",
                  )}
                </h3>
                <p>
                  {t(
                    lang,
                    "Da posição de solo aos centros de área, guie o tráfego virtual com procedimentos reais.",
                    "From ground positions to area centres, guide virtual traffic with real procedures.",
                  )}
                </p>
                <ol className="journey-steps">
                  <li>
                    <span className="journey-step-index">01</span>
                    <span>
                      {t(
                        lang,
                        "Cadastre-se na VATSIM e vincule-se à VATBRZ",
                        "Join VATSIM and select VATBRZ as your division",
                      )}
                    </span>
                  </li>
                  <li>
                    <span className="journey-step-index">02</span>
                    <span>
                      {t(
                        lang,
                        "Acesse o Portal ATC para manuais e softwares",
                        "Open the ATC Portal for manuals and software",
                      )}
                    </span>
                  </li>
                  <li>
                    <span className="journey-step-index">03</span>
                    <span>
                      {t(
                        lang,
                        "Participe da instrução e assuma sua primeira posição",
                        "Complete training and take your first position",
                      )}
                    </span>
                  </li>
                </ol>
                <span className="journey-cta">
                  <span>
                    {t(lang, "Explorar área ATC", "Explore the ATC hub")}
                  </span>
                  <Icon name="arrow" size={17} />
                </span>
              </div>
            </Link>
          </div>
          <div className="journey-help-strip">
            <span className="journey-help-label">
              {t(
                lang,
                "Ficou em dúvida por onde começar?",
                "Not sure where to start?",
              )}
            </span>
            <div className="journey-help-links">
              <a href="#faq">
                <Icon name="book" size={15} />
                {t(lang, "Perguntas frequentes", "FAQ")}
              </a>
              <Link href={"/" + lang + "/contact"}>
                <Icon name="headset" size={15} />
                {t(lang, "Fale com a equipe", "Talk to the team")}
              </Link>
              <a
                href={links.community}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="users" size={15} />
                {t(lang, "Comunidade VATSIM", "VATSIM community")}
              </a>
            </div>
          </div>
        </section>
        <NetworkPanel lang={lang} />
        <section className="community-grid">
          <div className="community-feature">
            <span className="eyebrow">
              {t(lang, "EVENTOS DA DIVISÃO", "DIVISION EVENTS")}
            </span>
            <h2>
              {t(lang, "Voe nos eventos", "Fly in division")}
              <br />
              {t(lang, "da VATBRZ.", "events.")}
            </h2>
            <p>
              {t(
                lang,
                "Participe de voos em grupo e aeroportos com controle completo organizados pela divisão.",
                "Join group flights and fully staffed airports organised by the division.",
              )}
            </p>
            <ActionLink href={"/" + lang + "/events"}>
              {t(lang, "Ver agenda de eventos", "View events calendar")}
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
            <h3>{t(lang, "Primeira vez na VATSIM?", "New to VATSIM?")}</h3>
            <p>
              {t(
                lang,
                "Veja o passo a passo para configurar o simulador ou entrar no treinamento de controle.",
                "Follow the steps to set up your simulator or join controller training.",
              )}
            </p>
            <Link
              href={"/" + lang + "/piloto#primeiros-passos"}
              className="list-link"
            >
              {t(lang, "Como começar a voar", "How to start flying")}
              <Icon name="arrow" size={18} />
            </Link>
            <Link
              href={"/" + lang + "/atc#primeiros-passos"}
              className="list-link"
            >
              {t(lang, "Como começar a controlar", "How to start controlling")}
              <Icon name="arrow" size={18} />
            </Link>
            <a
              href={links.community}
              target="_blank"
              rel="noopener noreferrer"
              className="list-link"
            >
              {t(lang, "Fóruns da VATSIM", "VATSIM forums")}
              <Icon name="external" size={16} />
            </a>
          </div>
        </section>
        <section className="faq-section" id="faq">
          <div>
            <span className="eyebrow">
              {t(lang, "DÚVIDAS COMUNS", "COMMON QUESTIONS")}
            </span>
            <h2>
              {t(lang, "Perguntas frequentes", "Frequently asked questions")}
            </h2>
            <p>
              {t(
                lang,
                "Respostas diretas sobre como funciona a rede e a divisão brasileira.",
                "Direct answers about how the network and the Brazilian division work.",
              )}
            </p>
            <Link className="text-link" href={"/" + lang + "/contact"}>
              {t(lang, "Ainda preciso de ajuda", "I still need help")}
              <Icon name="arrow" size={17} />
            </Link>
          </div>
          <div className="faq-list">
            {[
              [dict.faq.q1, dict.faq.a1],
              [
                t(
                  lang,
                  "Preciso pagar para participar?",
                  "Do I need to pay to join?",
                ),
                t(
                  lang,
                  "A participação na VATSIM é gratuita. Você precisa de um simulador compatível e de um cliente de conexão; alguns simuladores e complementos são pagos.",
                  "VATSIM membership is free. You need a compatible simulator and a connection client; some simulators and add-ons are paid.",
                ),
              ],
              [dict.faq.q3, dict.faq.a3],
              [
                t(
                  lang,
                  "Onde encontro os materiais de treinamento?",
                  "Where can I find training materials?",
                ),
                t(
                  lang,
                  "Na área de Pilotos você encontra os primeiros passos. Para controle, a área ATC reúne o acesso ao portal de manuais e treinamento da divisão.",
                  "The Pilots section covers your first steps. For controlling, the ATC hub links to the division's manuals and training portal.",
                ),
              ],
            ].map(([q, a]) => (
              <details key={q}>
                <summary>
                  {q}
                  <span aria-hidden="true">+</span>
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
