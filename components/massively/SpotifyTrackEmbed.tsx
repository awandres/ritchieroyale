import type { Release } from "@/lib/site";

function SpotifyEmbed({
  kind,
  id,
  title,
}: {
  kind: "track" | "playlist";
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

/** The release's promo playlist if it has one, otherwise the track itself. */
export function SpotifyReleaseEmbed({ release }: { release: Release }) {
  return release.spotifyPlaylistId ? (
    <SpotifyPlaylistEmbed
      playlistId={release.spotifyPlaylistId}
      title={`${release.title} playlist on Spotify`}
    />
  ) : (
    <SpotifyTrackEmbed
      trackId={release.spotifyTrackId}
      title={`${release.title} on Spotify`}
    />
  );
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
