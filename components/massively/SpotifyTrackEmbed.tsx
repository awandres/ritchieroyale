import type { Release } from "@/lib/site";

function SpotifyEmbed({
  kind,
  id,
  title,
}: {
  kind: "track" | "album" | "playlist";
  id: string;
  title: string;
}) {
  return (
    <iframe
      title={title}
      src={`https://open.spotify.com/embed/${kind}/${id}?utm_source=generator`}
      width="100%"
      height={352}
      style={{ borderRadius: 12, border: 0 }}
      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      allowFullScreen
      loading="lazy"
    />
  );
}

export function SpotifyPlaylistEmbed({
  playlistId,
  title = "Spotify playlist",
}: {
  playlistId: string;
  title?: string;
}) {
  return <SpotifyEmbed kind="playlist" id={playlistId} title={title} />;
}

/**
 * The release's promo playlist if it has one and `withPlaylist` is set,
 * otherwise the track, otherwise the album. Renders nothing for releases that
 * are not on Spotify.
 */
export function SpotifyReleaseEmbed({
  release,
  withPlaylist = true,
}: {
  release: Release;
  withPlaylist?: boolean;
}) {
  const title = `${release.title} on Spotify`;

  if (withPlaylist && release.spotifyPlaylistId) {
    return (
      <SpotifyPlaylistEmbed
        playlistId={release.spotifyPlaylistId}
        title={`${release.title} playlist on Spotify`}
      />
    );
  }
  if (release.spotifyTrackId) {
    return <SpotifyTrackEmbed trackId={release.spotifyTrackId} title={title} />;
  }
  if (release.spotifyAlbumId) {
    return <SpotifyEmbed kind="album" id={release.spotifyAlbumId} title={title} />;
  }
  return null;
}

export default function SpotifyTrackEmbed({
  trackId,
  title = "Spotify player",
}: {
  trackId: string;
  title?: string;
}) {
  return <SpotifyEmbed kind="track" id={trackId} title={title} />;
}
