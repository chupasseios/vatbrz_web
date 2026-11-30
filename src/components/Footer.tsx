import Image from "next/image";
import Link from "next/link";
import { assetPath } from "@/lib/base-path";
import { links, t } from "@/lib/portal";

export default function Footer({ lang }: { lang: string }) {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <div className="footer-brand-mark">
              <Image
                src={assetPath("/logos/vatbrz_logodark.svg")}
                alt="VATBRZ"
                width={136}
                height={46}
                className="footer-logo"
              />
              <Image
                src={assetPath("/assets/flag_brasil.svg")}
                alt=""
                width={20}
                height={14}
                className="brazil-flag"
                aria-hidden="true"
              />
            </div>
            <p className="footer-tagline">
              {t(
                lang,
                "Simulação de voo e controle de tráfego aéreo no Brasil.",
                "Flight simulation and air traffic control in Brazil.",
              )}
            </p>
          </div>

          <div className="footer-col">
            <h3>{t(lang, "Divisão", "Division")}</h3>
            <Link href={"/" + lang}>{t(lang, "Início", "Home")}</Link>
            <Link href={"/" + lang + "/staff"}>
              {t(lang, "Nossa equipe", "Our team")}
            </Link>
            <Link href={"/" + lang + "/events"}>
              {t(lang, "Eventos", "Events")}
            </Link>
            <Link href={"/" + lang + "/branding"}>
              {t(lang, "Identidade visual", "Brand assets")}
            </Link>
            <Link href={"/" + lang + "/contact"}>
              {t(lang, "Fale conosco", "Contact us")}
            </Link>
          </div>

          <div className="footer-col">
            <h3>{t(lang, "Sistemas", "Systems")}</h3>
            <Link href={"/" + lang + "/piloto"}>
              {t(lang, "Área do piloto", "Pilot hub")}
            </Link>
            <Link href={"/" + lang + "/atc"}>
              {t(lang, "Área do controlador", "Controller hub")}
            </Link>
            <Link href={"/" + lang + "/resources"}>
              {t(lang, "Central de recursos", "Resource centre")}
            </Link>
            <Link href={"/" + lang + "/resources/atc-report"}>
              {t(lang, "Reporte ATC", "ATC report")}
            </Link>
            <a href={links.radar} target="_blank" rel="noopener noreferrer">
              {t(lang, "Radar ao vivo", "Live radar")}
            </a>
          </div>

          <div className="footer-col">
            <h3>{t(lang, "Ajuda", "Help")}</h3>
            <Link href={"/" + lang + "#faq"}>
              {t(lang, "Dúvidas recorrentes", "FAQ")}
            </Link>
            <a href={links.account} target="_blank" rel="noopener noreferrer">
              {t(lang, "Portal do membro", "Member portal")}
            </a>
            <a href={links.atc} target="_blank" rel="noopener noreferrer">
              {t(lang, "Portal de controle", "ATC portal")}
            </a>
            <a href={links.learning} target="_blank" rel="noopener noreferrer">
              {t(lang, "Centro de aprendizagem", "Learning centre")}
            </a>
            <a href={links.community} target="_blank" rel="noopener noreferrer">
              {t(lang, "Comunidade VATSIM", "VATSIM community")}
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom-wrap">
        <div className="container footer-bottom">
          <div className="footer-legal">
            <span>
              © {year} VATBRZ ·{" "}
              {t(
                lang,
                "Divisão Brasileira da VATSIM.",
                "Brazilian Division of VATSIM.",
              )}
            </span>
            <p>
              {t(
                lang,
                "Destinado exclusivamente à simulação de voo. Não utilizar para navegação aérea real.",
                "Exclusively for flight simulation. Not for real-world navigation.",
              )}
            </p>
          </div>

          <div
            className="footer-social"
            aria-label={t(lang, "Redes e canais", "Social and channels")}
          >
            <a
              href="https://www.youtube.com/@VATSIMBrasil"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/vatsimbrasil"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a
              href="https://github.com/vatsim-brasil"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.26 5.68.42.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
              </svg>
            </a>
            <Link
              href={"/" + lang + "/contact"}
              aria-label={t(lang, "Fale conosco", "Contact us")}
            >
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
