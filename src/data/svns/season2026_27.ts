/**
 * HSBC SVNS 2026/27 — season data
 * --------------------------------------------------
 * Hand-entered from official and reputable sources.
 * Update after every tournament weekend.
 *
 * Sources (checked 7 December 2026):
 * - Calendar: World Rugby / rugby.com.au schedule announcement
 * - Finals: svns.com match-day wraps, PINA / Arab News
 * - Placings and series standings: official standings on svns.com
 */

export type SvnsEvent = {
  slug: string;
  city: string;
  country: string;
  stadium: string;
  dates: string;
  stage: "Series" | "World Championship";
  men?: { winner: string; runnerUp: string; score: string; placings: string[] };
  women?: { winner: string; runnerUp: string; score: string; placings: string[] };
  note?: string;
};

export const SEASON_LABEL = "2026/27";
export const LAST_UPDATED = "7 December 2026";

export const svnsCalendar: SvnsEvent[] = [
  {
    slug: "dubai",
    city: "Dubai",
    country: "United Arab Emirates",
    stadium: "The Sevens Stadium",
    dates: "28–29 November 2026",
    stage: "Series",
    men: {
      winner: "Fiji",
      runnerUp: "Argentina",
      score: "19–14",
      placings: ["Fiji", "Argentina", "South Africa", "France", "New Zealand", "Spain", "Australia", "USA"],
    },
    women: {
      winner: "New Zealand",
      runnerUp: "Japan",
      score: "27–0",
      placings: ["New Zealand", "Japan", "Australia", "USA", "France", "Spain", "Canada", "Fiji"],
    },
  },
  {
    slug: "cape-town",
    city: "Cape Town",
    country: "South Africa",
    stadium: "Cape Town Stadium",
    dates: "5–6 December 2026",
    stage: "Series",
    men: {
      winner: "Argentina",
      runnerUp: "South Africa",
      score: "24–17",
      placings: ["Argentina", "South Africa", "France", "Fiji", "New Zealand", "Australia", "USA", "Spain"],
    },
    women: {
      winner: "New Zealand",
      runnerUp: "Australia",
      score: "41–10",
      placings: ["New Zealand", "Australia", "USA", "France", "Fiji", "Japan", "Canada", "Spain"],
    },
  },
  {
    slug: "singapore",
    city: "Singapore",
    country: "Singapore",
    stadium: "The Kallang",
    dates: "30–31 January 2027",
    stage: "Series",
  },
  {
    slug: "perth",
    city: "Perth",
    country: "Australia",
    stadium: "HBF Park",
    dates: "6–7 February 2027",
    stage: "Series",
  },
  {
    slug: "vancouver",
    city: "Vancouver",
    country: "Canada",
    stadium: "BC Place",
    dates: "6–7 March 2027",
    stage: "Series",
  },
  {
    slug: "new-york",
    city: "New York",
    country: "USA",
    stadium: "Sports Illustrated Stadium",
    dates: "13–14 March 2027",
    stage: "Series",
  },
  {
    slug: "hong-kong",
    city: "Hong Kong",
    country: "Hong Kong China",
    stadium: "Kai Tak Sports Park",
    dates: "9–11 April 2027",
    stage: "World Championship",
  },
  {
    slug: "valladolid",
    city: "Valladolid",
    country: "Spain",
    stadium: "Estadio José Zorrilla",
    dates: "21–23 May 2027",
    stage: "World Championship",
  },
  {
    slug: "bordeaux",
    city: "Bordeaux",
    country: "France",
    stadium: "Stade Atlantique",
    dates: "Late May 2027",
    stage: "World Championship",
    note: "Final weekend — exact dates to be confirmed",
  },
];

export type StandingRow = { rank: number; team: string; points: number };

/** Series standings after round 2 (Cape Town), as published on svns.com. */
export const menStandings: StandingRow[] = [
  { rank: 1, team: "Argentina", points: 38 },
  { rank: 2, team: "South Africa", points: 34 },
  { rank: 3, team: "Fiji", points: 34 },
  { rank: 4, team: "France", points: 30 },
  { rank: 5, team: "New Zealand", points: 24 },
  { rank: 6, team: "Australia", points: 18 },
  { rank: 7, team: "Spain", points: 16 },
  { rank: 8, team: "USA", points: 14 },
];

export const womenStandings: StandingRow[] = [
  { rank: 1, team: "New Zealand", points: 40 },
  { rank: 2, team: "Australia", points: 34 },
  { rank: 3, team: "USA", points: 30 },
  { rank: 4, team: "Japan", points: 28 },
  { rank: 5, team: "France", points: 26 },
  { rank: 6, team: "Fiji", points: 18 },
  { rank: 7, team: "Canada", points: 16 },
  { rank: 8, team: "Spain", points: 16 },
];
