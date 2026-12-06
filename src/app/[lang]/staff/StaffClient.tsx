"use client";
import { useCallback, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/Icon";
import type { Dictionary } from "@/lib/i18n";
import type { StaffDepartment, StaffMember } from "@/services/staff";

function normalizeText(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function departmentCount(d: StaffDepartment) {
  return (
    d.members.length +
    (d.subDepartments?.reduce((n, s) => n + s.members.length, 0) || 0)
  );
}

export default function StaffClient({
  staffData,
  lang,
  dict,
  demo = false,
}: {
  staffData: StaffDepartment[];
  lang: string;
  dict: Dictionary["staff"];
  demo?: boolean;
}) {
  const [department, setDepartment] = useState("all");
  const [query, setQuery] = useState("");

  const departmentMeta = dict.departments as Record<
    string,
    { name: string; description: string } | undefined
  >;
  const subDepartmentMeta = dict.subDepartments as Record<
    string,
    string | undefined
  >;
  const roleMeta = dict.roles as Record<string, string | undefined>;

  const normalizedQuery = useMemo(() => normalizeText(query), [query]);

  const displayName = useCallback(
    (m: StaffMember) =>
      !demo && !m.vacant
        ? m.name
        : m.vacant
          ? dict.vacantPosition
          : dict.leadToConfirm,
    [demo, dict.vacantPosition, dict.leadToConfirm],
  );

  const memberMatches = useCallback(
    (m: StaffMember) => {
      if (!normalizedQuery) return true;
      return normalizeText(
        `${displayName(m)} ${m.name} ${m.role} ${roleMeta[m.role] || ""}`,
      ).includes(normalizedQuery);
    },
    [normalizedQuery, displayName, roleMeta],
  );

  const slots = useMemo(
    () => staffData.reduce((n, d) => n + departmentCount(d), 0),
    [staffData],
  );

  const departments = useMemo(
    () =>
      staffData.filter((d) => {
        if (department !== "all" && department !== d.id) return false;
        if (!normalizedQuery) return true;
        const meta = departmentMeta[d.id];
        const deptText = meta
          ? `${meta.name} ${meta.description} ${d.name}`
          : d.name;
        return (
          normalizeText(deptText).includes(normalizedQuery) ||
          d.members.some(memberMatches) ||
          Boolean(d.subDepartments?.some((s) => s.members.some(memberMatches)))
        );
      }),
    [staffData, department, normalizedQuery, departmentMeta, memberMatches],
  );

  const card = (m: StaffMember) => (
    <article
      className={"staff-card " + (m.vacant ? "staff-vacant" : "")}
      key={m.id}
    >
      <div className="staff-avatar">
        {m.photoUrl && !m.vacant ? (
          <Image
            src={m.photoUrl}
            alt=""
            fill
            sizes="54px"
            style={{ objectFit: "cover" }}
          />
        ) : (
          <Icon name={m.vacant ? "users" : "headset"} size={23} />
        )}
      </div>
      <div>
        <span className="eyebrow">{roleMeta[m.role] || m.role}</span>
        <h3>{displayName(m)}</h3>
        {demo && <p>{dict.templateLabel}</p>}
      </div>
    </article>
  );

  const positionsLabel = demo
    ? dict.metricsTemplatePositions
    : dict.metricsPositions;

  return (
    <>
      {demo && (
        <div className="notice">
          <Icon name="users" size={17} />
          <p>{dict.demoNotice}</p>
        </div>
      )}
      <div className="staff-layout">
        <aside className="staff-sidebar" aria-label={dict.filterAria}>
          <span className="eyebrow">{dict.departmentsEyebrow}</span>
          <button
            type="button"
            aria-pressed={department === "all"}
            onClick={() => setDepartment("all")}
          >
            {dict.allDepartments}
            <span>{staffData.length}</span>
          </button>
          {staffData.map((d) => (
            <button
              type="button"
              key={d.id}
              aria-pressed={department === d.id}
              onClick={() => setDepartment(d.id)}
            >
              {departmentMeta[d.id]?.name || d.name}
              <span>{departmentCount(d)}</span>
            </button>
          ))}
          <div className="sidebar-help">
            <p>{dict.sidebarHelpPrompt}</p>
            <Link href={"/" + lang + "/contact"}>
              {dict.sidebarHelpLink} →
            </Link>
          </div>
        </aside>
        <div>
          <div className="staff-metrics">
            <div>
              <strong>{staffData.length}</strong>
              <span>{dict.metricsDepartments}</span>
            </div>
            <div>
              <strong>{slots}</strong>
              <span>{positionsLabel}</span>
            </div>
            <div>
              <Icon name="users" size={26} />
              <span>{dict.metricsVolunteers}</span>
            </div>
          </div>
          <label className="search-input">
            <Icon name="search" />
            <span className="sr-only">{dict.searchLabel}</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={dict.searchPlaceholder}
            />
          </label>
          <p className="result-count" role="status" style={{ marginTop: 12 }}>
            {departments.length}{" "}
            {departments.length === 1 ? dict.countSingular : dict.countPlural}
          </p>
          {departments.map((d) => {
            const meta = departmentMeta[d.id];
            const deptText = meta
              ? `${meta.name} ${meta.description} ${d.name}`
              : d.name;
            const showAll =
              !normalizedQuery ||
              normalizeText(deptText).includes(normalizedQuery);
            return (
              <section key={d.id} className="staff-section" data-dept={d.id}>
                <div className="department-heading">
                  <h2>
                    <span className="dept-dot" aria-hidden="true" />
                    {meta?.name || d.name}
                  </h2>
                  <span>
                    {departmentCount(d)} {positionsLabel}
                  </span>
                </div>
                {meta?.description && <p>{meta.description}</p>}
                <div className="staff-grid">
                  {d.members
                    .filter((m) => showAll || memberMatches(m))
                    .map(card)}
                </div>
                {d.subDepartments?.map((s) => {
                  const members = s.members.filter(
                    (m) => showAll || memberMatches(m),
                  );
                  return members.length > 0 ? (
                    <div className="subdepartment" key={s.id}>
                      <h3>{subDepartmentMeta[s.id] || s.name}</h3>
                      <div className="staff-grid">{members.map(card)}</div>
                    </div>
                  ) : null;
                })}
              </section>
            );
          })}
          {departments.length === 0 && (
            <div className="empty-state">
              <Icon name="search" size={30} />
              <h3>{dict.emptyTitle}</h3>
              <p>{dict.emptyDescription}</p>
              <button
                type="button"
                className="button button-secondary"
                onClick={() => {
                  setQuery("");
                  setDepartment("all");
                }}
              >
                {dict.clearFilters}
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
