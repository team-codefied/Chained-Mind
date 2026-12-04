import { FacebookIcon, InstagramIcon } from "./Icons";
import { FACEBOOK_URL, INSTAGRAM_URL } from "@/lib/site";

const cls =
  "flex h-9 w-9 items-center justify-center rounded-full border border-steel/40 text-ivory/80 transition hover:border-ivory hover:bg-ivory hover:text-midnight";

/** Icons always show; they become links once a profile URL is set. */
export function SocialLinks({ size = 17, className = "" }: { size?: number; className?: string }) {
  const links = [
    { href: FACEBOOK_URL, label: "Facebook", Icon: FacebookIcon },
    { href: INSTAGRAM_URL, label: "Instagram", Icon: InstagramIcon },
  ];
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {links.map(({ href, label, Icon }) =>
        href ? (
          <a key={label} href={href} aria-label={label} target="_blank" rel="noopener noreferrer" className={cls}>
            <Icon size={size} />
          </a>
        ) : (
          <span key={label} role="img" aria-label={label} className={cls}>
            <Icon size={size} />
          </span>
        ),
      )}
    </div>
  );
}
