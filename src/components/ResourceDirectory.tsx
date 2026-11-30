"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Icon from "./Icon";
import type { Dictionary } from "@/lib/i18n";
import { getResources, type Resource } from "@/lib/portal";

const validCategories = ["all", "pilot", "atc", "community", "favorites"];

function normalizeText(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function resourceHost(
  href: string,
  onThisPortal: string,
  externalLink: string,
) {
  if (!href.startsWith("https://")) return onThisPortal;
  try {
    return new URL(href).hostname.replace(/^www\./, "");
  } catch {
    return externalLink;
  }
}

export default function ResourceDirectory({
  lang,
  dict,
  common,
}: {
  lang: string;
  dict: Dictionary["resources"];
  common: Pick<
    Dictionary["common"],
    "open" | "access" | "onThisPortal" | "externalLink"
  >;
}) {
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

  const indexedResources = useMemo(
    () =>
      getResources(lang, dict.items).map((resource) => ({
        resource,
        searchText: normalizeText(
          `${resource.title} ${resource.description} ${resource.provider}`,
        ),
        host: resourceHost(
          resource.href,
          common.onThisPortal,
          common.externalLink,
        ),
      })),
    [lang, dict.items, common.onThisPortal, common.externalLink],
  );

  const favoriteSet = useMemo(() => new Set(favorites), [favorites]);

  const queryMatches = useMemo(() => {
    const needle = normalizeText(query);
    if (!needle) return indexedResources;
    return indexedResources.filter((entry) =>
      entry.searchText.includes(needle),
    );
  }, [indexedResources, query]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      all: queryMatches.length,
      pilot: 0,
      atc: 0,
      community: 0,
      favorites: 0,
    };
    for (const { resource } of queryMatches) {
      counts[resource.category]++;
      if (favoriteSet.has(resource.id)) counts.favorites++;
    }
    return counts;
  }, [queryMatches, favoriteSet]);

  const resources = useMemo(
    () =>
      queryMatches.filter(({ resource }) =>
        category === "all"
          ? true
          : category === "favorites"
            ? favoriteSet.has(resource.id)
            : category === resource.category,
      ),
    [queryMatches, category, favoriteSet],
  );

  const categoryLabel = (cat: Resource["category"]) => dict.categories[cat];

  const categories: [keyof Dictionary["resources"]["categories"], string][] = [
    ["all", dict.categories.all],
    ["pilot", dict.categories.pilot],
    ["atc", dict.categories.atc],
    ["community", dict.categories.community],
    ["favorites", dict.categories.favorites],
  ];

  return (
    <div className="resource-directory">
      <div className="directory-toolbar">
        <label className="search-input">
          <Icon name="search" size={18} />
          <span className="sr-only">{dict.directory.searchLabel}</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={dict.directory.searchPlaceholder}
          />
          {query && (
            <button
              type="button"
              className="search-clear"
              aria-label={dict.directory.clearSearch}
              onClick={() => setQuery("")}
            >
              <Icon name="close" size={15} />
            </button>
          )}
        </label>
        <span className="muted small">{dict.directory.favoritesNote}</span>
      </div>
      <div className="filter-row" aria-label={dict.directory.filterAria}>
        {categories.map(([id, label]) => (
          <button
            type="button"
            key={id}
            aria-pressed={category === id}
            onClick={() => setCategory(id)}
          >
            {id === "favorites" && <Icon name="star" size={14} />}
            <span>{label}</span>
            <span className="filter-count">{categoryCounts[id]}</span>
          </button>
        ))}
      </div>
      <p className="result-count" role="status">
        {resources.length}{" "}
        {resources.length === 1
          ? dict.directory.countSingular
          : dict.directory.countPlural}
      </p>
      <div className="resource-grid">
        {resources.map(({ resource, host }) => {
          const external = resource.href.startsWith("https://");
          const isFavorite = favoriteSet.has(resource.id);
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
                    {categoryLabel(resource.category)}
                  </span>
                  <button
                    disabled={!ready}
                    type="button"
                    className={
                      "favorite-button " + (isFavorite ? "is-favorite" : "")
                    }
                    aria-pressed={isFavorite}
                    aria-label={
                      (isFavorite
                        ? dict.directory.favoriteRemovePrefix
                        : dict.directory.favoriteAddPrefix) + resource.title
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
                <span className="resource-host">{host}</span>
                <span className="resource-open">
                  {external ? common.open : common.access}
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
            {category === "favorites"
              ? dict.directory.emptyFavoritesTitle
              : dict.directory.emptySearchTitle}
          </h3>
          <p>
            {category === "favorites"
              ? dict.directory.emptyFavoritesDescription
              : dict.directory.emptySearchDescription}
          </p>
          <button
            type="button"
            className="button button-secondary"
            onClick={() => {
              setQuery("");
              setCategory("all");
            }}
          >
            {dict.directory.seeAll}
          </button>
        </div>
      )}
    </div>
  );
}
