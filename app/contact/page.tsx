import { getSite } from "@/lib/content";
import type { ContactCard, Site } from "@/lib/content/schemas";

export const metadata = {
  title: getSite().contact.metaTitle,
};

type Item = {
  icon: () => JSX.Element;
  label: string;
  value: string;
  hint?: string;
  href: string;
};

const icons: Record<ContactCard["icon"], () => JSX.Element> = {
  calendar: CalendarIcon,
  person: PersonIcon,
  write: WriteIcon,
  phone: PhoneIcon,
};

// Cards come from content/site.json → contact.cards. The action decides where
// the card links to; a hint replaces the shown value (email/phone).
function toItem(card: ContactCard, site: Site): Item {
  const target = {
    booking: { href: site.bookingUrl, value: "" },
    email: { href: `mailto:${site.email}`, value: site.email },
    phone: { href: site.phone.href, value: site.phone.display },
    link: { href: card.href ?? "", value: "" },
  }[card.action];
  return {
    icon: icons[card.icon],
    label: card.label,
    value: card.hint ? "" : target.value,
    hint: card.hint,
    href: target.href,
  };
}

export default function ContactPage() {
  const site = getSite();
  const items = site.contact.cards.map((c) => toItem(c, site));

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-24 md:py-0">
      <header className="w-full max-w-5xl mb-10 md:mb-14 text-center md:text-left">
        <h1 className="text-3xl md:text-5xl font-medium tracking-tight text-white leading-[1.05]">
          {site.contact.heading}
        </h1>
        <p className="mt-3 md:mt-4 text-sm md:text-base text-[#AAAAAA] max-w-xl mx-auto md:mx-0 leading-relaxed">
          {site.contact.intro}
        </p>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 w-full max-w-6xl">
        {items.map((item) => {
          const Icon = item.icon;
          const isExternal = item.href.startsWith("http");
          const display = item.value || item.hint || "";

          return (
            <a
              key={item.label}
              href={item.href}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noopener noreferrer" : undefined}
              aria-label={display ? `${item.label}: ${display}` : item.label}
              className="group relative flex flex-col rounded-[24px] bg-zinc-800 ring-1 ring-white/5 px-4 py-6 md:p-7 min-h-[320px] md:min-h-[220px] cursor-pointer transition-all duration-200 hover:bg-surface hover:ring-white/15 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              {/* Header: icon + label */}
              <div className="flex items-start gap-2.5 text-white pr-7">
                <span className="mt-[2px] shrink-0 transition-colors duration-200 group-hover:text-accent">
                  <Icon />
                </span>
                <span className="text-base md:text-[1.05rem] font-medium leading-snug">
                  {item.label}
                </span>
              </div>

              {/* Arrow affordance — slides in on hover */}
              <span
                aria-hidden
                className="absolute top-6 right-4 md:top-7 md:right-7 text-white/40 text-lg leading-none translate-x-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-hover:text-white"
              >
                {isExternal ? "↗" : "→"}
              </span>

              {/* Value or hint. Email/phone stay on one line from 360px up to md;
                  the smaller text and px-4 above are what make them fit. */}
              {display && (
                <p
                  className={`mt-auto pt-6 md:text-[0.95rem] leading-snug ${
                    item.value
                      ? "text-xs min-[390px]:text-[13px] text-white/80 group-hover:text-white"
                      : "text-sm text-[#AAAAAA]/70 italic"
                  } transition-colors duration-200`}
                >
                  <span
                    className={
                      item.value
                        ? "bg-[length:0_1px] bg-no-repeat bg-bottom group-hover:bg-[length:100%_1px] bg-gradient-to-r from-white/40 to-white/40 transition-[background-size] duration-300 break-words min-[360px]:whitespace-nowrap md:whitespace-normal"
                        : ""
                    }
                  >
                    {display}
                  </span>
                </p>
              )}
            </a>
          );
        })}
      </div>
    </div>
  );
}

/* ——— inline icons (line, 1.5px) ——— */

function CalendarIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 9h18M8 3v4M16 3v4" />
    </svg>
  );
}
function PersonIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
    </svg>
  );
}
function WriteIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 20h4l11-11-4-4L4 16v4z" />
      <path d="M14 6l4 4" />
    </svg>
  );
}
function PhoneIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
    </svg>
  );
}
