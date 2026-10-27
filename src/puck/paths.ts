/** URL path segments joined without a leading slash. Empty string is the home page. */
export type EditablePath = "" | "pages/house" | "pages/made-to-order";

export const EDITABLE_PATHS: EditablePath[] = ["", "pages/house", "pages/made-to-order"];

export function normalizeEditablePath(segments: string[] | undefined): EditablePath | null {
  const path = (segments ?? []).join("/");
  return EDITABLE_PATHS.includes(path as EditablePath) ? (path as EditablePath) : null;
}

export function editablePathToHref(path: EditablePath): string {
  return path === "" ? "/" : `/${path}`;
}

export function editablePathLabel(path: EditablePath): string {
  if (path === "") return "Home";
  if (path === "pages/house") return "The House";
  return "Made to Order";
}
