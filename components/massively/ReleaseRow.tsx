import Image from "next/image";

import ReleaseLinks from "@/components/massively/ReleaseLinks";
import { SpotifyReleaseEmbed } from "@/components/massively/SpotifyTrackEmbed";
import { siteConfig, type Release } from "@/lib/site";

/** Artwork on the left; label, links and Spotify player on the right. */
export default function ReleaseRow({
  release,
  priority = false,
}: {
  release: Release;
  priority?: boolean;
}) {
  return (
    <div className="row gtr-50">
      <div className="col-6 col-12-medium">
        <span className="image fit">
          <Image
            src={release.artwork}
            alt={`${siteConfig.name} "${release.title}" cover art`}
            width={release.artworkWidth}
            height={release.artworkHeight}
            priority={priority}
            sizes="(max-width: 980px) 92vw, 460px"
            style={{ width: "100%", height: "auto" }}
          />
        </span>
      </div>
      <div className="col-6 col-12-medium">
        <h4>{release.label}</h4>
        <p>{release.blurb ?? <>&ldquo;{release.title}&rdquo; - out now.</>}</p>
        <ReleaseLinks release={release} />
        <SpotifyReleaseEmbed release={release} withPlaylist={false} />
      </div>
    </div>
  );
}
