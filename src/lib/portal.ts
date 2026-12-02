import type { IconName } from "@/components/Icon";
import type { Dictionary } from "@/lib/i18n";

export const links = {
  join: "https://my.vatsim.net/register",
  account: "https://my.vatsim.net/",
  radar: "https://vatsim-radar.com/",
  charts: "https://aisweb.decea.mil.br/",
  weather: "https://redemet.decea.mil.br/",
  atc: "https://atc.vatsim.com.br/",
  hub: "https://hub.vatsim.com.br/home",
  stats: "https://stats.vatsim.net/dashboard",
  networkStatus: "https://network-status.vatsim.net/",
  stepclimbIds: "https://ids.stepclimb.net/",
  stepclimbBooking: "https://booking.stepclimb.net/",
  community: "https://community.vatsim.net/",
  learning: "https://my.vatsim.net/learn",
  prefile: "https://my.vatsim.net/pilots/flightplan",
  vpilot: "https://vpilot.rosscarlson.dev/",
  xpilot: "https://xpilot.app/",
  swift: "https://swift-project.org/",
  fsltl: "https://www.fslivetrafficliveries.com/",
  aig: "https://www.alpha-india.net/ai-manager/",
  xpilotDocs: "https://docs.xpilot-project.org/",
  euroscope: "https://euroscope.hu/",
  trackAudio: "https://github.com/pierr3/TrackAudio/releases",
  vatis: "https://vatis.app/",
  sectorFileManager:
    "https://github.com/VectorsATCGroup/euroscope-sector-file-manager/releases/tag/v1.2.0",
  codeOfConduct: "https://vatsim.net/docs/policy/code-of-conduct",
} as const;

export type ResourceId = keyof Dictionary["resources"]["items"];

export interface Resource {
  id: ResourceId;
  title: string;
  description: string;
  provider: string;
  category: "pilot" | "atc" | "community";
  icon: IconName;
  href: string;
}

const RESOURCE_CATALOG: {
  id: ResourceId;
  provider: string;
  category: Resource["category"];
  icon: IconName;
  href: (lang: string) => string;
}[] = [
  {
    id: "charts",
    provider: "AISWEB · DECEA",
    category: "pilot",
    icon: "map",
    href: () => links.charts,
  },
  {
    id: "weather",
    provider: "REDEMET · DECEA",
    category: "pilot",
    icon: "cloud",
    href: () => links.weather,
  },
  {
    id: "prefile",
    provider: "MY VATSIM",
    category: "pilot",
    icon: "plane",
    href: () => links.prefile,
  },
  {
    id: "radar",
    provider: "VATSIM RADAR",
    category: "community",
    icon: "compass",
    href: () => links.radar,
  },
  {
    id: "hub",
    provider: "VATBRZ · HUB",
    category: "community",
    icon: "users",
    href: () => links.hub,
  },
  {
    id: "atc",
    provider: "VATBRZ · ATC",
    category: "atc",
    icon: "tower",
    href: () => links.atc,
  },
  {
    id: "atc-report",
    provider: "VATBRZ · FEEDBACK",
    category: "atc",
    icon: "headset",
    href: (lang) => "/" + lang + "/resources/atc-report",
  },
  {
    id: "stepclimb-ids",
    provider: "STEPCLIMB",
    category: "atc",
    icon: "monitor",
    href: () => links.stepclimbIds,
  },
  {
    id: "stepclimb-booking",
    provider: "STEPCLIMB",
    category: "community",
    icon: "bookmark",
    href: () => links.stepclimbBooking,
  },
  {
    id: "learning",
    provider: "VATSIM",
    category: "pilot",
    icon: "book",
    href: () => links.learning,
  },
  {
    id: "events",
    provider: "VATBRZ",
    category: "community",
    icon: "calendar",
    href: (lang) => "/" + lang + "/events",
  },
  {
    id: "community",
    provider: "VATSIM COMMUNITY",
    category: "community",
    icon: "users",
    href: () => links.community,
  },
  {
    id: "staff",
    provider: "VATBRZ",
    category: "community",
    icon: "headset",
    href: (lang) => "/" + lang + "/staff",
  },
];

export function getResources(
  lang: string,
  items: Dictionary["resources"]["items"],
): Resource[] {
  return RESOURCE_CATALOG.map((entry) => ({
    id: entry.id,
    title: items[entry.id].title,
    description: items[entry.id].description,
    provider: entry.provider,
    category: entry.category,
    icon: entry.icon,
    href: entry.href(lang),
  }));
}

export function safeExternalUrl(url: string) {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" ? parsed.href : undefined;
  } catch {
    return undefined;
  }
}
