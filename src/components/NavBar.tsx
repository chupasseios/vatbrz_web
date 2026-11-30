"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useRef, useState } from "react";
import FavoritesMenu, { MobileFavoritesSection } from "./FavoritesMenu";
import Icon from "./Icon";
import ThemeToggle from "./ThemeToggle";
import { assetPath } from "@/lib/base-path";
import type { Dictionary } from "@/lib/i18n";
import { links } from "@/lib/portal";

function LanguageSwitcher({
  otherLang,
  otherPath,
  ariaLabel,
  label,
  onSelect,
}: {
  otherLang: string;
  otherPath: string;
  ariaLabel: string;
  label: string;
  onSelect: () => void;
}) {
  const searchParams = useSearchParams();
  const query = searchParams.toString();
  const href = query ? `${otherPath}?${query}` : otherPath;
  return (
    <Link
      className="language-link"
      href={href}
      hrefLang={otherLang}
      lang={otherLang}
      aria-label={ariaLabel}
      onClick={onSelect}
    >
      {label}
    </Link>
  );
}

export default function NavBar({
  lang,
  dict,
  resourceItems,
}: {
  lang: string;
  dict: Dictionary["nav"];
  resourceItems: Dictionary["resources"]["items"];
}) {
  const pathname = usePathname() || "/" + lang;
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const pages = [
    ["", dict.home],
    ["piloto", dict.pilots],
    ["atc", dict.atc],
    ["events", dict.events],
    ["resources", dict.resources],
    ["staff", dict.staff],
  ];
  const cleanPath = pathname.replace(/\/+$/, "") || "/";
  const isCurrent = (path: string) => {
    const target = "/" + lang + (path ? "/" + path : "");
    return path
      ? cleanPath === target || cleanPath.startsWith(target + "/")
      : cleanPath === target;
  };
  const otherLang = lang === "en" ? "pt-br" : "en";
  const otherPath = pathname.replace(/^\/(pt-br|en)(?=\/|$)/, "/" + otherLang);

  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="container nav-row">
        <Link
          href={"/" + lang}
          className="brand"
          aria-label={dict.brandAria}
          onClick={() => setOpen(false)}
        >
          <Image
            src={assetPath("/logos/vatbrz_logodark.svg")}
            alt="VATBRZ"
            width={128}
            height={43}
            preload
            loading="eager"
          />
        </Link>
        <nav className="desktop-nav" aria-label={dict.mainNavAria}>
          {pages.map(([path, label]) => (
            <Link
              href={"/" + lang + (path ? "/" + path : "")}
              key={path}
              aria-current={isCurrent(path) ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
          <FavoritesMenu
            lang={lang}
            dict={dict.favorites}
            resourceItems={resourceItems}
          />
        </nav>
        <div className="nav-actions">
          <ThemeToggle lang={lang} labels={dict.theme} />
          <Suspense
            fallback={
              <Link
                className="language-link"
                href={otherPath}
                hrefLang={otherLang}
                lang={otherLang}
                aria-label={dict.switchLanguageAria}
                onClick={() => setOpen(false)}
              >
                {dict.switchLanguageLabel}
              </Link>
            }
          >
            <LanguageSwitcher
              otherLang={otherLang}
              otherPath={otherPath}
              ariaLabel={dict.switchLanguageAria}
              label={dict.switchLanguageLabel}
              onSelect={() => setOpen(false)}
            />
          </Suspense>
          <a
            className="member-button"
            href={links.account}
            target="_blank"
            rel="noopener noreferrer"
          >
            {dict.memberArea}
            <Icon name="external" size={14} />
          </a>
          <button
            ref={toggle}
            type="button"
            className="icon-button menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? dict.closeMenu : dict.openMenu}
            onClick={() => setOpen((current) => !current)}
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>
      {open && (
        <nav
          id="mobile-menu"
          className="mobile-menu"
          aria-label={dict.mobileMenuAria}
        >
          {pages.map(([path, label]) => (
            <Link
              key={path}
              onClick={() => setOpen(false)}
              href={"/" + lang + (path ? "/" + path : "")}
              aria-current={isCurrent(path) ? "page" : undefined}
            >
              {label}
              <Icon name="chevron" size={16} />
            </Link>
          ))}
          <MobileFavoritesSection
            lang={lang}
            dict={dict.favorites}
            resourceItems={resourceItems}
            onSelect={() => setOpen(false)}
          />
          <a href={links.account} target="_blank" rel="noopener noreferrer">
            {dict.memberArea}
            <Icon name="external" size={16} />
          </a>
        </nav>
      )}
    </header>
  );
}
