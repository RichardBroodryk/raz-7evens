// --------------------------------------------------
// RAZ 7EVENS — SEARCH INDEX (Sevens pages + anthems)
// --------------------------------------------------

import { anthemNations } from "./anthemNations";
import { SEVENS_ANTHEMS } from "../config/product";

export type SearchEntityType = "tournament" | "nation" | "hub";

export interface SearchEntity {
  id: string;
  type: SearchEntityType;
  title: string;
  subtitle?: string;
  keywords: string[];
  route: string;
}

function normalize(text: string) {
  return text.toLowerCase().trim();
}

const HUBS: SearchEntity[] = [
  { id: "svns", type: "hub", title: "Sevens hub", route: "/svns", keywords: ["sevens", "svns", "7s", "series", "tournaments"] },
  { id: "matches", type: "hub", title: "Matches", route: "/svns/matches", keywords: ["matches", "fixtures", "results", "schedule"] },
  { id: "pools", type: "hub", title: "Pools", route: "/svns/pools", keywords: ["pools", "standings", "table"] },
  { id: "knockouts", type: "hub", title: "Knockouts", route: "/svns/knockouts", keywords: ["knockouts", "quarter", "semi", "final", "bracket"] },
  { id: "anthems", type: "hub", title: "Anthems", route: "/anthems", keywords: ["anthems", "lyrics", "songs"] },
];

function nationEntries(): SearchEntity[] {
  return anthemNations
    .filter((n) => SEVENS_ANTHEMS.includes(n.id))
    .map((n) => ({
      id: `anthem-${n.id}`,
      type: "nation" as const,
      title: n.name,
      subtitle: n.anthem.title,
      keywords: [normalize(n.name), normalize(n.anthem.title), "anthem"],
      route: `/anthems/${n.id}`,
    }));
}

// The parameter is kept for compatibility with the shared nav component.
export function buildSearchIndex(_tier?: string): SearchEntity[] {
  return [...HUBS, ...nationEntries()];
}

export function searchEntities(query: string, index: SearchEntity[]): SearchEntity[] {
  const q = normalize(query);
  if (!q) return [];
  return index.filter((item) =>
    [item.title, item.subtitle, ...item.keywords]
      .filter(Boolean)
      .join(" ")
      .toLowerCase()
      .includes(q)
  );
}
