import type { Metadata } from "next";

import ReleaseRow from "@/components/massively/ReleaseRow";
import SpotifyArtistEmbed, {
  SpotifyAlbumEmbed,
} from "@/components/massively/SpotifyArtistEmbed";
import YouTubeEmbed from "@/components/massively/YouTubeEmbed";
import { albums, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: `${siteConfig.name} - Music`,
};

export default function MusicPage() {
  return (
    <section className="post">
      <h1>Music</h1>

      {siteConfig.releases.map((release, index) => (
        <div key={release.title}>
          {index > 0 && <hr className="break" />}
          <ReleaseRow release={release} priority={index === 0} />
        </div>
      ))}

      <hr className="break" />
      <ReleaseRow release={siteConfig.demo} />

      {siteConfig.spotifyArtistId && (
        <>
          <h2>Top Tracks</h2>
          <SpotifyArtistEmbed artistId={siteConfig.spotifyArtistId} />
        </>
      )}

      {siteConfig.featuredVideoId && (
        <>
          <h2>Video</h2>
          <YouTubeEmbed
            videoId={siteConfig.featuredVideoId}
            title={siteConfig.featuredVideoTitle}
          />
        </>
      )}

      {albums.length > 0 && (
        <>
          <h2>Latest Releases</h2>
          {albums.map((album) => (
            <div className="row gtr-50" key={album.title}>
              <div className="col-6 col-12-medium">
                <span className="image fit">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={album.art} alt={`${album.title} cover art`} />
                </span>
                <h4>{album.title}</h4>
                <p>{album.subtitle}</p>
              </div>
              {album.spotifyAlbumId && (
                <div className="col-6 col-12-medium">
                  <SpotifyAlbumEmbed albumId={album.spotifyAlbumId} />
                </div>
              )}
            </div>
          ))}
        </>
      )}
    </section>
  );
}
