import Image from "next/image";

import ReleaseLinks from "@/components/massively/ReleaseLinks";
import ReleaseRow from "@/components/massively/ReleaseRow";
import ShowList from "@/components/massively/ShowList";
import { SpotifyReleaseEmbed } from "@/components/massively/SpotifyTrackEmbed";
import YouTubeEmbed from "@/components/massively/YouTubeEmbed";
import { latestRelease, olderReleases, siteConfig } from "@/lib/site";

export default function OverviewPage() {
  return (
    <>
      <section className="post">
        <div className="row gtr-50">
          <div className="col-6 col-12-medium">
            <span className="image fit">
              <Image
                src={latestRelease.artwork}
                alt={`${siteConfig.name} new single "${latestRelease.title}" out now`}
                width={latestRelease.artworkWidth}
                height={latestRelease.artworkHeight}
                priority
                sizes="(max-width: 980px) 92vw, 460px"
                style={{ width: "100%", height: "auto" }}
              />
            </span>
          </div>
          <div className="col-6 col-12-medium">
            {latestRelease.video ? (
              <div className="rr-video-col">
                <h4>
                  {latestRelease.label} &ldquo;{latestRelease.title}&rdquo; out now
                </h4>
                <YouTubeEmbed
                  videoId={latestRelease.video.id}
                  vertical={latestRelease.video.vertical}
                />
              </div>
            ) : (
              <div className="rr-feature-col">
                <h4>{latestRelease.label}</h4>
                <h2>{latestRelease.title}</h2>
                <p>Out now everywhere.</p>
                <ReleaseLinks release={latestRelease} />
              </div>
            )}
          </div>
        </div>

        <SpotifyReleaseEmbed release={latestRelease} />
      </section>

      {olderReleases.length > 0 && (
        <section className="post">
          <h2>Earlier Releases</h2>
          {olderReleases.map((release, index) => (
            <div key={release.title}>
              {index > 0 && <hr className="break" />}
              <ReleaseRow release={release} />
            </div>
          ))}
        </section>
      )}

      <article className="shows post featured">
        <h1>Upcoming Shows</h1>
        <ShowList shows={siteConfig.upcomingShows} />
      </article>
    </>
  );
}
