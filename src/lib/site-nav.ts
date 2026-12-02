export interface SiteDestination {
  id: "home" | "projects" | "contact" | "playground";
  href: string;
  label: string;
  hint: string;
  /** Terminal-style command used by the retro theme. */
  command: string;
}

/** Primary destinations offered as recovery paths (e.g. on the 404 page). */
export const SITE_DESTINATIONS: ReadonlyArray<SiteDestination> = [
  {
    id: "home",
    href: "/",
    label: "Home",
    hint: "Start from the top",
    command: "cd /home",
  },
  {
    id: "projects",
    href: "/#projects",
    label: "Projects",
    hint: "Selected work",
    command: "cd /projects",
  },
  {
    id: "contact",
    href: "/#contact-me",
    label: "Contact",
    hint: "Get in touch",
    command: "cd /contact",
  },
  {
    id: "playground",
    href: "/playground",
    label: "Playground",
    hint: "Experiments & tools",
    command: "cd /playground",
  },
];

const MAX_DISPLAY_PATH_LENGTH = 64;

/** Shortens a requested pathname so long or hostile URLs cannot break layout. */
export function formatRequestedPath(pathname: string | null | undefined): string {
  const path = (pathname ?? "").trim() || "/";
  if (path.length <= MAX_DISPLAY_PATH_LENGTH) return path;
  return `${path.slice(0, MAX_DISPLAY_PATH_LENGTH - 1)}…`;
}
