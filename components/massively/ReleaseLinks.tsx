import type { Release } from "@/lib/site";

/** Main listen button plus per-service icons. Renders nothing without links. */
export default function ReleaseLinks({ release }: { release: Release }) {
  const primary = release.smartLink
    ? { href: release.smartLink, label: "Listen Now" }
    : release.bandcampUrl
      ? { href: release.bandcampUrl, label: "Listen on Bandcamp" }
      : null;
  const links = release.links ?? [];

  if (!primary && links.length === 0) return null;

  return (
    <div className="rr-release-links">
      {primary && (
        <ul className="actions">
          <li>
            <a
              href={primary.href}
              target="_blank"
              rel="noreferrer"
              className="button primary"
            >
              {primary.label}
            </a>
          </li>
        </ul>
      )}
      {links.length > 0 && (
        <ul className="icons epk-social">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className={`icon brands ${link.icon}`}
              >
                <span className="label">
                  {release.title} on {link.label}
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
