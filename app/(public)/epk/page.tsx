import type { Metadata } from "next";

import AboutBlock from "@/components/massively/AboutBlock";
import PhotoGrid from "@/components/massively/PhotoGrid";
import PressList from "@/components/massively/PressList";
import SpotifyArtistEmbed from "@/components/massively/SpotifyArtistEmbed";
import YouTubeEmbed from "@/components/massively/YouTubeEmbed";
import { epk, press, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: `${siteConfig.name} - EPK`,
  description: siteConfig.description,
};

/** Splits a list into `count` consecutive columns, filling left to right. */
function toColumns<T>(items: T[], count: number): T[][] {
  const perColumn = Math.ceil(items.length / count);
  return Array.from({ length: count }, (_, index) =>
    items.slice(index * perColumn, (index + 1) * perColumn),
  ).filter((column) => column.length > 0);
}

/** One-page press kit, laid out after the Milestones EPK. */
export default function EpkPage() {
  const [firstGrid = [], secondGrid = []] = epk.photoGrids;

  return (
    <>
      <section className="post">
        <div className="row gtr-50">
          <div className="col-6 col-12-medium">
            <div className="rr-epk-embed">
              <SpotifyArtistEmbed artistId={epk.spotifyArtistId} />
            </div>
          </div>
          {epk.featuredVideo && (
            <div className="col-6 col-12-medium">
              <div className="rr-video-col">
                <YouTubeEmbed
                  videoId={epk.featuredVideo.id}
                  vertical={epk.featuredVideo.vertical}
                />
              </div>
            </div>
          )}
        </div>
      </section>

      <article className="post featured bio">
        <AboutBlock />

        {epk.sharedStageWith.length > 0 && (
          <div className="rr-epk-section rr-epk-stage">
            <p>
              <b>{siteConfig.name} has shared the stage with:</b>
            </p>
            <div className="row">
              {toColumns(epk.sharedStageWith, 2).map((column) => (
                <div className="col-6" key={column[0]}>
                  <p>
                    {column.map((act) => (
                      <span key={act}>
                        {act}
                        <br />
                      </span>
                    ))}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {press.length > 0 && (
          <div className="rr-epk-section">
            <h2>Press</h2>
            <PressList items={press} />
          </div>
        )}

        {firstGrid.length > 0 && (
          <div className="rr-epk-section rr-epk-grid">
            <PhotoGrid photos={firstGrid} />
          </div>
        )}

        {epk.venues.length > 0 && (
          <div className="rr-epk-section rr-epk-venues">
            <h2>Venues Played</h2>
            <div className="row">
              {toColumns(epk.venues, 3).map((column) => (
                <div className="col-4 col-12-small" key={column[0].city}>
                  {column.map((group) => (
                    <div key={group.city}>
                      <h5>{group.city}</h5>
                      <p>
                        {group.venues.map((venue) => (
                          <span key={venue}>
                            {venue}
                            <br />
                          </span>
                        ))}
                      </p>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}

        {secondGrid.length > 0 && (
          <div className="rr-epk-section rr-epk-grid">
            <PhotoGrid photos={secondGrid} />
          </div>
        )}
      </article>

      {epk.videos.length > 0 && (
        <section className="post featured">
          <div className="row gtr-50">
            {epk.videos.map((video) => (
              <div className="col-6 col-12-medium" key={video.id}>
                <h4>{video.title}</h4>
                <h6>{video.subtitle}</h6>
                <div className="rr-promo-video">
                  <YouTubeEmbed videoId={video.id} vertical={video.vertical} />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
