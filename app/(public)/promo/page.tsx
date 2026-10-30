import type { Metadata } from "next";

import PromoIntakeForm from "@/components/massively/PromoIntakeForm";
import { SpotifyReleaseEmbed } from "@/components/massively/SpotifyTrackEmbed";
import YouTubeEmbed from "@/components/massively/YouTubeEmbed";
import { latestRelease, siteConfig } from "@/lib/site";

/** Shared by link only, so it is kept out of the nav and out of search. */
export const metadata: Metadata = {
  title: `${siteConfig.name} - ${latestRelease.title}`,
  robots: { index: false, follow: false },
};

export default function PromoPage() {
  return (
    <article className="post featured text-center">
      <header className="major">
        <h1>{latestRelease.title}</h1>
        <p>The new single from {siteConfig.name}. Out now.</p>
      </header>

      {latestRelease.video && (
        <div className="rr-promo-video">
          <YouTubeEmbed
            videoId={latestRelease.video.id}
            vertical={latestRelease.video.vertical}
          />
        </div>
      )}

      <SpotifyReleaseEmbed release={latestRelease} />

      <hr className="break" />

      <h2>Stay in the Loop</h2>
      <p>
        Leave your details and we&apos;ll let you know about new music, plus
        when the Revue is headed to your town.
      </p>
      <PromoIntakeForm songTitle={latestRelease.title} />
    </article>
  );
}
