import { siteConfig } from "@/lib/site";

/** Heading, social icons, then the press photos beside the bio and links. */
export default function AboutBlock() {
  const { pressPhotos } = siteConfig;
  const hasPhotos = pressPhotos.length > 0;

  return (
    <>
      <h1>About</h1>
      <ul className="epk-social icons">
        {siteConfig.social.map((item) => (
          <li key={item.label}>
            <a
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className={`icon brands ${item.icon}`}
            >
              <span className="label">{item.label}</span>
            </a>
          </li>
        ))}
      </ul>

      <div className="row gtr-50">
        {hasPhotos && (
          <div className="col-5 col-12-medium">
            {pressPhotos.map((src) => (
              <span className="image fit" key={src}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt={`${siteConfig.name} press photo`} />
              </span>
            ))}
          </div>
        )}
        <div
          className={hasPhotos ? "col-7 col-12-medium rr-about-text" : "col-12"}
          style={{ textAlign: "left" }}
        >
          {siteConfig.bio.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}

          <ul className="rr-profile-links">
            {siteConfig.profileLinks.map((link) => (
              <li key={link.label}>
                <b>{link.label}</b> &ndash;{" "}
                <a href={link.href} target="_blank" rel="noreferrer">
                  {link.text}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
