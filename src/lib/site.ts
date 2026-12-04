export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.michaeloleniacz.com").replace(/\/$/, "");
export const BUY_URL = process.env.NEXT_PUBLIC_BUY_URL || "https://a.co/d/05LexLlG";
export const FACEBOOK_URL = process.env.NEXT_PUBLIC_FACEBOOK_URL || "";
export const INSTAGRAM_URL = process.env.NEXT_PUBLIC_INSTAGRAM_URL || "";
export const AUTHOR_EMAIL = process.env.NEXT_PUBLIC_AUTHOR_EMAIL || "";

export const AUTHOR = "Michael Oleniacz";
export const BOOK = "Chained Mind";
export const SUBTITLE = "Manipulated Under Pressure";

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About the Author" },
  { href: "/books", label: "Books" },
  { href: "/contact", label: "Contact Us" },
] as const;

export const CHAPTERS = [
  "The Breaking Point",
  "The Beginning of the End",
  "Poland and Return",
  "The Streets of New York",
  "Wheels and Deals",
  "Falling Apart",
  "The System",
  "Memories and Scars",
  "The Journey",
  "Hell at Gouverneur",
  "Moving Through the System",
  "Mid State",
  "The Final Stretch",
];
