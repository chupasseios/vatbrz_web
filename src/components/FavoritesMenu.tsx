"use client";
import Link from "next/link";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Icon from "./Icon";
import {
  getFavoritesSnapshot,
  getServerFavoritesSnapshot,
  subscribeFavorites,
  toggleFavorite,
} from "@/lib/favorites";
import type { Dictionary } from "@/lib/i18n";
import { getResources, type Resource, type ResourceId } from "@/lib/portal";

function useFavoriteResources(
  lang: string,
  resourceItems: Dictionary["resources"]["items"],
) {
  const favoriteIds = useSyncExternalStore(
    subscribeFavorites,
    getFavoritesSnapshot,
    getServerFavoritesSnapshot,
  );

  return useMemo(() => {
    if (favoriteIds.length === 0) return [];
    const byId = new Map(
      getResources(lang, resourceItems).map((resource) => [
        resource.id,
        resource,
      ]),
    );
    return favoriteIds
      .map((id) => byId.get(id as ResourceId))
      .filter((resource): resource is Resource => Boolean(resource));
  }, [favoriteIds, lang, resourceItems]);
}

export default function FavoritesMenu({
  lang,
  dict,
  resourceItems,
}: {
  lang: string;
  dict: Dictionary["nav"]["favorites"];
  resourceItems: Dictionary["resources"]["items"];
}) {
  const favoriteResources = useFavoriteResources(lang, resourceItems);
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const isOpen = open && favoriteResources.length > 0;

  useEffect(() => {
    if (!isOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  if (favoriteResources.length === 0) return null;

  const singleColumn = favoriteResources.length === 1;

  return (
    <div className="favorites-menu" ref={containerRef}>
      <button
        ref={triggerRef}
        type="button"
        className="favorites-trigger"
        aria-haspopup="true"
        aria-expanded={isOpen}
        aria-controls="header-favorites-dropdown"
        aria-label={dict.buttonAria}
        onClick={() => setOpen(!isOpen)}
      >
        <span>{dict.title}</span>
        <Icon name="chevron" size={14} className="favorites-trigger-chevron" />
      </button>

      {isOpen && (
        <div
          id="header-favorites-dropdown"
          className={
            "favorites-dropdown" +
            (singleColumn ? " favorites-dropdown-single" : "")
          }
          role="region"
          aria-label={dict.title}
        >
          <ul className="favorites-dropdown-grid">
            {favoriteResources.map((resource) => {
              const external = resource.href.startsWith("https://");
              const itemContent = (
                <>
                  <span className="favorites-item-icon">
                    <Icon name={resource.icon} size={20} />
                  </span>
                  <span className="favorites-item-copy">
                    <strong>{resource.title}</strong>
                    <span>{resource.description}</span>
                  </span>
                </>
              );

              return (
                <li key={resource.id} className="favorites-dropdown-item">
                  {external ? (
                    <a
                      className="favorites-item-link"
                      href={resource.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setOpen(false)}
                    >
                      {itemContent}
                    </a>
                  ) : (
                    <Link
                      className="favorites-item-link"
                      href={resource.href}
                      onClick={() => setOpen(false)}
                    >
                      {itemContent}
                    </Link>
                  )}
                  <button
                    type="button"
                    className="favorites-item-remove"
                    aria-label={dict.removePrefix + resource.title}
                    onClick={() => {
                      const next = toggleFavorite(resource.id);
                      if (next.length === 0) setOpen(false);
                    }}
                  >
                    <Icon name="close" size={14} />
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="favorites-dropdown-foot">
            <Link
              className="favorites-dropdown-manage"
              href={`/${lang}/resources?category=favorites`}
              onClick={() => setOpen(false)}
            >
              {dict.manage}
              <Icon name="arrow" size={14} />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export function MobileFavoritesSection({
  lang,
  dict,
  resourceItems,
  onSelect,
}: {
  lang: string;
  dict: Dictionary["nav"]["favorites"];
  resourceItems: Dictionary["resources"]["items"];
  onSelect: () => void;
}) {
  const favoriteResources = useFavoriteResources(lang, resourceItems);

  if (favoriteResources.length === 0) return null;

  return (
    <div className="mobile-favorites">
      <div className="mobile-favorites-head">
        <span>{dict.title}</span>
        <Link
          href={`/${lang}/resources?category=favorites`}
          onClick={onSelect}
        >
          {dict.manage}
        </Link>
      </div>
      <div className="mobile-favorites-list">
        {favoriteResources.map((resource) => {
          const external = resource.href.startsWith("https://");
          const content = (
            <>
              <span className="favorites-item-icon">
                <Icon name={resource.icon} size={18} />
              </span>
              <span className="favorites-item-copy">
                <strong>{resource.title}</strong>
                <span>{resource.description}</span>
              </span>
            </>
          );
          return external ? (
            <a
              key={resource.id}
              className="mobile-favorite-link"
              href={resource.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onSelect}
            >
              {content}
            </a>
          ) : (
            <Link
              key={resource.id}
              className="mobile-favorite-link"
              href={resource.href}
              onClick={onSelect}
            >
              {content}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
