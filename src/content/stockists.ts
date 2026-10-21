/**
 * Stockists. Add a room here and it appears on the page.
 *
 * `map` is a Google Maps search link — no API key, no place id to go stale.
 * `instagram` and `site` are optional.
 */
export type Stockist = {
  name: string;
  lines: string[];
  map?: string;
  instagram?: string;
  site?: string;
};

const maps = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

export const stockists: Stockist[] = [
  {
    name: "Kurulu Bay",
    lines: ["Gurunkanda, Kathaluwa", "Ahangama, Sri Lanka"],
    map: maps("Kurulu Bay, Gurunkanda, Kathaluwa, Ahangama, Sri Lanka"),
    instagram: "https://www.instagram.com/kurulubay",
    site: "https://kurulubay.com",
  },
  {
    name: "Marea Collective",
    lines: ["Largo de Santo Isidoro 10b", "Santo Isidoro", "2640-096 Mafra, Portugal"],
    map: maps("Largo de Santo Isidoro 10b, Santo Isidoro, 2640-096 Mafra, Portugal"),
    instagram: "https://www.instagram.com/collectivemarea",
  },
  {
    name: "AYU Studio",
    lines: ["By appointment", "Southern Province, Sri Lanka"],
  },
];
