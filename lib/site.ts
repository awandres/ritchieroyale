import type { Photo } from "@/lib/photos";

/**
 * Content for the public site. Editing this file is enough to change the nav,
 * social links, contact details and show listings without touching markup.
 */

export type SocialLink = {
  label: string;
  href: string;
  /** Font Awesome brand class, e.g. "fa-instagram". */
  icon: string;
};

export type Video = {
  /** YouTube video ID. */
  id: string;
  /** Shorts are filmed vertically, so the embed needs a 9:16 frame over 16:9. */
  vertical?: boolean;
};

export type Release = {
  title: string;
  /** Shown above the title, e.g. "New Single". */
  label: string;
  /** Square artwork under public/. */
  artwork: string;
  artworkWidth: number;
  artworkHeight: number;
  /** Replaces the default `"<title>" - out now.` line under the label. */
  blurb?: string;
  /** Spotify track ID for the embedded player. */
  spotifyTrackId?: string;
  /** Spotify album ID, for releases published as an album rather than a track. */
  spotifyAlbumId?: string;
  /**
   * Playlist promoting this release. When set, the Overview and /promo pages
   * embed it in place of the single track.
   */
  spotifyPlaylistId?: string;
  /** Smart link covering every service, used for the main "Listen Now" button. */
  smartLink?: string;
  /** Used for the main button when there is no smart link. */
  bandcampUrl?: string;
  /** Per-service links, shown as icons beside the main button. */
  links?: SocialLink[];
  /** Promo clip shown beside the artwork when this is the newest release. */
  video?: Video;
};

export type Show = {
  /** Free-form so "6/29 - Saturday" style entries work. */
  date: string;
  venue: string;
  location: string;
  /** Support acts, one line each. */
  support?: string[];
  ticketUrl?: string;
  /** Gig poster under public/, shown beneath the listing. */
  poster?: { src: string; width: number; height: number };
};

/**
 * Newest first. The first entry is the featured release on the Overview page;
 * the rest are listed beneath it as older entries.
 */
const releases: Release[] = [
  {
    title: "Know How It Feels",
    label: "New Single",
    artwork: "/images/know-how-it-feels.jpg",
    artworkWidth: 640,
    artworkHeight: 640,
    spotifyAlbumId: "5hlnZANk354m7DmFl8AeOm",
    smartLink: "https://ffm.to/know-how-it-feels",
    links: [
      {
        label: "Spotify",
        href: "https://open.spotify.com/album/5hlnZANk354m7DmFl8AeOm",
        icon: "fa-spotify",
      },
      {
        label: "Apple Music",
        href: "https://music.apple.com/us/album/know-how-it-feels-single/6832923854",
        icon: "fa-itunes-note",
      },
    ],
  },
  {
    title: "Seventh Heaven",
    label: "Second Single",
    artwork: "/images/seventh-heaven.jpg",
    artworkWidth: 1080,
    artworkHeight: 1080,
    spotifyTrackId: "3T4prav4SL4Je7TroBBzqx",
    spotifyPlaylistId: "4rrOpT2Z2HDqdli6SqmMYI",
    video: { id: "Kiefn__eHZw", vertical: true },
  },
  {
    title: "Don't Wait",
    label: "Debut Single",
    artwork: "/images/debut-single.jpg",
    artworkWidth: 1080,
    artworkHeight: 1080,
    spotifyTrackId: "2nkoYA4paGa0P3nWHfNd14",
  },
];

const bandcampDemoUrl =
  "https://ritchieroyale.bandcamp.com/album/ritchie-royale-demo";

/**
 * Kept out of `releases` so it never becomes the featured single. Anywhere the
 * site links to the demo, it goes to Bandcamp; there is no embed for it.
 */
const demo: Release = {
  title: "Demo",
  label: "Demo",
  artwork: "/images/demo.jpg",
  artworkWidth: 900,
  artworkHeight: 900,
  blurb: "The original three-track demo, on Bandcamp.",
  bandcampUrl: bandcampDemoUrl,
};

export const siteConfig = {
  name: "Ritchie Royale",
  tagline: "Rock N' Roll Revue",
  description:
    `Ritchie Royale's Rock N' Roll Revue - new single "Know How It Feels" out now.`,
  email: "alex.r.wandres@gmail.com",

  /** Site logo, shown in the header. Square crop of the double-R pin. */
  logo: {
    src: "/images/logo-double-r.jpg",
    width: 900,
    height: 900,
  },

  releases,
  demo,

  /** Biography for the Press and EPK pages, one entry per paragraph. */
  bio: [
    "Ritchie Royale is a veteran artist from the Baltimore area doing self-described 'apocalyptic cowboy doom rock'. After working with multiple bands over the years, he put together a project that reflects all of his varied influences.",
    `'Seventh Heaven' is the 2nd single from his upcoming debut album "DIVIDER", recorded by Kenny Eaton at Mystery Ton Studios (Teen Mortgage) and mixed by Jarvis Taveniere (Surf Curse, The Growlers, Night Moves). The first single, 'Don't Wait', was a dreamy but driving indie pop track, but with the 2nd song he really brings the sludge with a dancy deep groove with heavy choruses.`,
    "The album could be described as a 'best of' of styles ranging from disco, funk, garage rock, alt pop, to classic rock n roll vibes.",
    `Next single - "Know How It Feels" will be released 11/27 (Black Friday).`,
  ],

  /** Stacked beside the bio on the Press and EPK pages, top to bottom. */
  pressPhotos: [
    "/images/epk-photo.jpg",
    "/images/photos/07-bruce-closeup-wide.jpg",
  ],

  /** Listed under the bio, written out in full so they can be copied. */
  profileLinks: [
    {
      label: "Instagram",
      text: "@ritchieroyale",
      href: "https://www.instagram.com/ritchieroyale/",
    },
    {
      label: "Spotify",
      text: "open.spotify.com/artist/63vAEGHUxuAZyBsSWvpSHq",
      href: "https://open.spotify.com/artist/63vAEGHUxuAZyBsSWvpSHq",
    },
    {
      label: "Bandcamp",
      text: "ritchieroyale.bandcamp.com/album/ritchie-royale-demo",
      href: bandcampDemoUrl,
    },
    {
      label: "Linktree",
      text: "linktr.ee/ritchieroyale",
      href: "https://linktr.ee/ritchieroyale",
    },
    {
      label: "Website",
      text: "ritchieroyale.com",
      href: "https://ritchieroyale.com/",
    },
  ],

  nav: [
    { href: "/", label: "Overview" },
    { href: "/music", label: "Music" },
    { href: "/shows", label: "Shows" },
    { href: "/photos", label: "Photos" },
    { href: "/press", label: "Press" },
    { href: "/shop", label: "Shop" },
  ],

  social: [
    {
      label: "Spotify",
      href: "https://open.spotify.com/artist/63vAEGHUxuAZyBsSWvpSHq",
      icon: "fa-spotify",
    },
    {
      label: "Apple Music",
      href: "https://music.apple.com/us/artist/ritchie-royale/6808670519",
      icon: "fa-itunes-note",
    },
    {
      label: "Bandcamp",
      href: bandcampDemoUrl,
      icon: "fa-bandcamp",
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/ritchieroyale/",
      icon: "fa-instagram",
    },
  ] satisfies SocialLink[],

  /**
   * Spotify artist ID for the embedded player. Leave empty to hide the embed.
   * Found in the artist URL: open.spotify.com/artist/<id>
   */
  spotifyArtistId: "",

  /** YouTube video ID for the featured video. Leave empty to hide it. */
  featuredVideoId: "",
  featuredVideoTitle: "",

  /**
   * Web3Forms access key, same service the Milestones site used for its
   * contact form. Set NEXT_PUBLIC_WEB3FORMS_KEY to enable submissions.
   */
  contactFormKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "",

  upcomingShows: [
    {
      date: "11/14 - Saturday",
      venue: "Cafe Nola",
      location: "Frederick, MD",
      support: ["Matthew Scott & The Houseplants", "Brood X"],
      poster: { src: "/images/shows/brood-x-poster.png", width: 850, height: 1100 },
    },
  ] satisfies Show[],
};

export const [latestRelease, ...olderReleases] = siteConfig.releases;

export type PressItem = {
  outlet: string;
  title: string;
  author?: string;
  date: string;
  url: string;
  /** What the piece covers, shown above the quote. */
  subject: string;
  /** Pull quote from the piece, without surrounding quote marks. */
  quote: string;
};

/** Coverage, newest first. Shown on the Press page and the EPK. */
export const press: PressItem[] = [
  {
    outlet: "Obscure Sound",
    title: `Ritchie Royale – "Don't Wait"`,
    author: "Mike Mineo",
    date: "September 10, 2026",
    url: "https://www.obscuresound.com/2026/09/ritchie-royale-dont-wait/",
    subject: `Review of debut single "Don't Wait"`,
    quote:
      "A memorable rocker from Ritchie Royale, pairing a climactic guitar-driven sound with themes of nostalgia, loss, and impermanence.",
  },
];

/**
 * Content for the one-page press kit at /epk. The bio and photo come from
 * siteConfig so they match the Press page. Starter copy: the stage and venue
 * lists are carried over from Alex's Milestones EPK, so trim them to what
 * fits Ritchie Royale.
 */
export const epk = {
  /** Spotify artist ID for the player at the top of the page. */
  spotifyArtistId: "63vAEGHUxuAZyBsSWvpSHq",
  /** The newest release that has one, which is not always the newest release. */
  featuredVideo: releases.find((release) => release.video)?.video,

  sharedStageWith: [
    "Badflower",
    "Tigercub",
    "The Sheepdogs",
    "Mo Lowda & The Humble",
    "The Ataris",
    "Seratones",
    "The Cold Seas",
    "Parlor Mobb",
    "Moving Units",
  ],

  /**
   * Photo mosaics, in order, on a fixed four-column grid. Each grid's cells
   * should add up to a multiple of four (wide/tall = 2, big = 4, plain = 1)
   * or the last row is left with a hole.
   */
  photoGrids: [
    [
      { src: "/images/photos/01-brick-wall-wide.jpg", alt: "Ritchie Royale playing a red guitar against an ivy-covered brick wall", span: "wide" },
      { src: "/images/photos/02-car-standing-tall.jpg", alt: "Ritchie Royale with a white guitar by the car", span: "tall" },
      { src: "/images/photos/03-citizens-cash-tall.jpg", alt: "Ritchie Royale in a lit doorway at night", span: "tall" },
      { src: "/images/photos/04-car-long-view-wide.jpg", alt: "Ritchie Royale leaning on a vintage convertible", span: "wide" },
      { src: "/images/photos/05-nola-tall.jpg", alt: "Ritchie Royale seated at a cafe table", span: "tall" },
      { src: "/images/photos/06-white-wall-tall.jpg", alt: "Ritchie Royale playing against a white wall", span: "tall" },
      { src: "/images/photos/09-steps-big.jpg", alt: "Ritchie Royale sitting on brick steps with a white guitar", span: "big" },
    ],
    [
      { src: "/images/photos/07-bruce-closeup-wide.jpg", alt: "Ritchie Royale in a white hat and sunglasses", span: "wide" },
      { src: "/images/photos/08-marble-wall.jpg", alt: "Ritchie Royale with a guitar against a marble wall", span: "" },
      { src: "/images/seventh-heaven.jpg", alt: "Ritchie Royale with a white guitar against a brick and shingle wall", span: "wide" },
      { src: "/images/photos/10-guitar-case-doorway-tall.jpg", alt: "Ritchie Royale in a doorway beside a guitar case", span: "", focus: "center 35%" },
      { src: "/images/photos/11-convertible-red-guitar-wide.jpg", alt: "Ritchie Royale playing a red guitar against a convertible", span: "wide", focus: "center 10%" },
    ],
  ] satisfies Photo[][],

  /** Grouped by city, laid out in three columns in this order. */
  venues: [
    { city: "Washington D.C.", venues: ["Black Cat", "Gypsy Sally's", "DC9"] },
    {
      city: "Baltimore",
      venues: ["Baltimore Soundstage", "Metro Gallery", "The 8x10", "Ottobar"],
    },
    { city: "Richmond", venues: ["The Broadberry", "The Camel"] },
    { city: "Harrisonburg", venues: ["Golden Pony", "MAC Rock (event)"] },
    { city: "Charlottesville", venues: ["Pro Re Nata", "Chinchilla Cafe"] },
    { city: "Staunton", venues: ["Baja Bean", "The Tempest"] },
  ],

  /** Shown in pairs at the bottom of the page. */
  videos: [
    { title: "Seventh Heaven", subtitle: "Promo Clip", id: "Kiefn__eHZw", vertical: true },
    { title: "Seventh Heaven", subtitle: "Teaser", id: "_QXSs9YPjpg", vertical: true },
  ] satisfies (Video & { title: string; subtitle: string })[],
};

export type Album = {
  title: string;
  subtitle: string;
  /** Path under public/, e.g. "/images/album-art.jpg". */
  art: string;
  /** Spotify album ID for the embed. */
  spotifyAlbumId?: string;
};

export const albums: Album[] = [];
