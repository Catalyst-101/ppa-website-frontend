import { contactLinks } from "./contactLinks.js";

const socialPages = Object.fromEntries(
  contactLinks.socials.map(({ name, href }) => [name, href]),
);

export const newsCards = [
  {
    id: "facebook",
    image: "/assets/friends.jpg",
    alt: "Children working together at a table",
    title: "School updates on Facebook",
    description: "Visit our Facebook page for updates from Pen & Page Academia.",
    category: "FACEBOOK",
    filter: "facebook",
    href: socialPages.Facebook,
    buttonText: "Visit Facebook",
  },
  {
    id: "instagram",
    image: "/assets/artist.jpg",
    alt: "Child exploring art and colour",
    title: "Moments on Instagram",
    description: "Find Pen & Page Academia on Instagram.",
    category: "INSTAGRAM",
    filter: "instagram",
    href: socialPages.Instagram,
    buttonText: "Visit Instagram",
  },
  {
    id: "tiktok",
    image: "/assets/outdoors.jpg",
    alt: "Children enjoying time outdoors",
    title: "Connect on TikTok",
    description: "Visit the school’s TikTok page for more from our community.",
    category: "TIKTOK",
    filter: "tiktok",
    href: socialPages.TikTok,
    buttonText: "Visit TikTok",
  },
];

export const homeNewsCards = newsCards;
