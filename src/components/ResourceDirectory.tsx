"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Icon from "./Icon";
import { getResources, t, type Resource } from "@/lib/portal";

const validCategories = ["all", "pilot", "atc", "community", "favorites"];

function resourceHost(href: string, lang: string) {
  if (!href.startsWith("https://")) {
    return t(lang, "Neste portal", "On this portal");
  }
  try {
    return new URL(href).hostname.replace(/^www\./, "");
  } catch {
    return t(lang, "Link externo", "External link");
  }
}

function categoryLabel(category: Resource["category"], lang: string) {
  if (category === "pilot") return t(lang, "Pilotos", "Pilots");
  if (category === "atc") return "ATC";
  return t(lang, "Comunidade", "Community");
}

export default function ResourceDirectory({ lang }: { lang: string }) {
  const searchParams = useSearchParams();
  const paramQuery = searchParams.get("q") || "";
  const rawCategory = searchParams.get("category") || "all";
  const paramCategory = validCategories.includes(rawCategory)
    ? rawCategory
    : "all";

  const [query, setQuery] = useState(paramQuery);
  const [category, setCategory] = useState(paramCategory);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setQuery(paramQuery);
      setCategory(paramCategory);
    });
    return () => cancelAnimationFrame(frame);
  }, [paramQuery, paramCategory]);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        const stored: unknown = JSON.parse(
          localStorage.getItem("vatbrz-favorites") || "[]",
        );
        if (Array.isArray(stored))
          setFavorites(
            stored.filter((item): item is string => typeof item === "string"),
          );
      } catch {}
      setReady(true);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const toggle = (id: string) => {
    const next = favorites.includes(id)
      ? favorites.filter((item) => item !== id)
      : [...favorites, id];
    setFavorites(next);
    try {
      localStorage.setItem("vatbrz-favorites", JSON.stringify(next));
    } catch {}
  };

  const normalize = (value: string) =>
    value
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();

  const allResources = getResources(lang);
  const matchesQuery = (resource: Resource) =>
    normalize(
      resource.title + resource.description + resource.provider,
    ).includes(normalize(query));

  const queryMatches = allResources.filter(matchesQuery);
  const resources = queryMatches.filter(
    (resource) =>
      category === "all" ||
      category === resource.category ||
      (category === "favorites" && favorites.includes(resource.id)),
  );

  const countByCategory = (id: string) => {
    if (id === "all") return queryMatches.length;
    if (id === "favorites") {
      return queryMatches.filter((r) => favorites.includes(r.id)).length;
    }
    return queryMatches.filter((r) => r.category === id).length;
  };

  const categories = [
    ["all", t(lang, "Todos", "All")],
    ["pilot", t(lang, "Pilotos", "Pilots")],
    ["atc", "ATC"],
    ["community", t(lang, "Comunidade", "Community")],
    ["favorites", t(lang, "Favoritos", "Favorites")],
  ];

  return (
    <div className="resource-directory">
      <div className="directory-toolbar">
        <label className="search-input">
          <Icon name="search" size={18} />
          <span className="sr-only">
            {t(lang, "Buscar recursos", "Search resources")}
          </span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t(
              lang,
              "Buscar cartas, meteorologia, manuais ou ferramentas...",
              "Search charts, weather, manuals or tools...",
            )}
          />
          {query && (
            <button
              type="button"
              className="search-clear"
              aria-label={t(lang, "Limpar busca", "Clear search")}
              onClick={() => setQuery("")}
            >
              <Icon name="close" size={15} />
            </button>
          )}
        </label>
        <span className="muted small">
          {t(
            lang,
            "Favoritos salvos neste navegador.",
            "Favorites saved in this browser.",
          )}
        </span>
      </div>
      <div
        className="filter-row"
        aria-label={t(lang, "Filtrar recursos", "Filter resources")}
      >
        {categories.map(([id, label]) => (
          <button
            type="button"
            key={id}
            aria-pressed={category === id}
            onClick={() => setCategory(id)}
          >
            {id === "favorites" && <Icon name="star" size={14} />}
            <span>{label}</span>
            <span className="filter-count">{countByCategory(id)}</span>
          </button>
        ))}
      </div>
      <p className="result-count" role="status">
        {resources.length}{" "}
        {t(
          lang,
          resources.length === 1
            ? "recurso encontrado"
            : "recursos encontrados",
          resources.length === 1 ? "resource found" : "resources found",
        )}
      </p>
      <div className="resource-grid">
        {resources.map((resource) => {
          const external = resource.href.startsWith("https://");
          const isFavorite = favorites.includes(resource.id);
          return (
            <article
              className="resource-card"
              data-category={resource.category}
              key={resource.id}
            >
              <div className="card-top">
                <span className="icon-box">
                  <Icon name={resource.icon} size={20} />
                </span>
                <div className="resource-card-meta">
                  <span className="resource-badge">
                    {categoryLabel(resource.category, lang)}
                  </span>
                  <button
                    disabled={!ready}
                    type="button"
                    className={
                      "favorite-button " + (isFavorite ? "is-favorite" : "")
                    }
                    aria-pressed={isFavorite}
                    aria-label={
                      t(
                        lang,
                        isFavorite ? "Remover favorito: " : "Favoritar: ",
                        isFavorite ? "Remove favorite: " : "Favorite: ",
                      ) + resource.title
                    }
                    onClick={() => toggle(resource.id)}
                  >
                    <Icon name="star" size={16} />
                  </button>
                </div>
              </div>
              <span className="eyebrow">{resource.provider}</span>
              <h3>
                <Link
                  className="resource-card-link"
                  href={resource.href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                >
                  {resource.title}
                </Link>
              </h3>
              <p>{resource.description}</p>
              <div className="resource-card-footer" aria-hidden="true">
                <span className="resource-host">
                  {resourceHost(resource.href, lang)}
                </span>
                <span className="resource-open">
                  {external
                    ? t(lang, "Abrir", "Open")
                    : t(lang, "Acessar", "Open")}
                  <Icon name={external ? "external" : "arrow"} size={15} />
                </span>
              </div>
            </article>
          );
        })}
      </div>
      {resources.length === 0 && (
        <div className="empty-state">
          <Icon name={category === "favorites" ? "star" : "search"} size={32} />
          <h3>
            {t(
              lang,
              category === "favorites"
                ? "Nenhum favorito salvo ainda."
                : "Nenhum recurso encontrado.",
              category === "favorites"
                ? "No favorites saved yet."
                : "No resources found.",
            )}
          </h3>
          <p>
            {t(
              lang,
              category === "favorites"
                ? "Clique na estrela de qualquer recurso para fixá-lo aqui."
                : "Experimente outro termo de busca ou volte para todos os recursos.",
              category === "favorites"
                ? "Click the star on any resource to pin it here."
                : "Try another search term or view all resources.",
            )}
          </p>
          <button
            type="button"
            className="button button-secondary"
            onClick={() => {
              setQuery("");
              setCategory("all");
            }}
          >
            {t(lang, "Ver todos os recursos", "See all resources")}
          </button>
        </div>
      )}
    </div>
  );
}
