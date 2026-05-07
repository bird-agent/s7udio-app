import { agency } from "@/data/agency";

export const metadata = {
  title: "Partnership — S7UDIO",
};

type Item = {
  icon: () => JSX.Element;
  label: string;
  value: string;
  hint?: string;
  href: string;
};

const items: Item[] = [
  {
    icon: CalendarIcon,
    label: "Book a call",
    value: "",
    hint: "30 min to understand the niche and the problem",
    href: agency.bookingUrl,
  },
  {
    icon: PersonIcon,
    label: "Pitch the opportunity",
    value: "",
    hint: "Tell us which market you own",
    href: `mailto:${agency.email}`,
  },
  {
    icon: WriteIcon,
    label: "Send an email",
    value: agency.email,
    href: `mailto:${agency.email}`,
  },
  {
    icon: PhoneIcon,
    label: "Call",
    value: agency.phone.display,
    href: agency.phone.href,
  },
  {
    icon: PinIcon,
    label: "Visit the studio",
    value: `${agency.address.line1}, ${agency.address.line2}, ${agency.address.country}`,
    href: agency.mapsUrl,
  },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-24 md:py-0">
      <header className="w-full max-w-5xl mb-10 md:mb-14 text-center md:text-left">
        <h1 className="text-3xl md:text-5xl font-medium tracking-tight text-white leading-[1.05]">
          Let's build a SaaS together.
        </h1>
        <p className="mt-3 md:mt-4 text-sm md:text-base text-[#AAAAAA] max-w-xl mx-auto md:mx-0 leading-relaxed">
          For experts who see a real problem in their own market and want to
          turn it into a product. We reply within one business day.
        </p>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4 w-full max-w-5xl">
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
              aria-label={item.value ? `${item.label}: ${item.value}` : item.label}
              className="group relative flex flex-col rounded-[20px] bg-[#020203] ring-1 ring-white/5 p-5 md:p-6 min-h-[176px] cursor-pointer transition-all duration-200 hover:bg-surface hover:ring-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              {/* Header: icon + label */}
              <div className="flex items-start gap-2.5 text-white">
                <span className="mt-0.5 transition-colors duration-200 group-hover:text-accent">
                  <Icon />
                </span>
                <span className="text-base md:text-[1.05rem] font-medium leading-tight">
                  {item.label}
                </span>
              </div>

              {/* Arrow affordance — slides in on hover */}
              <span
                aria-hidden
                className="absolute top-5 right-5 md:top-6 md:right-6 text-white/40 text-lg leading-none translate-x-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-hover:text-white"
              >
                {isExternal ? "↗" : "→"}
              </span>

              {/* Value or hint */}
              {display && (
                <p
                  className={`mt-auto text-sm md:text-[0.95rem] leading-snug ${
                    item.value
                      ? "text-white/80 group-hover:text-white"
                      : "text-[#AAAAAA]/70 italic"
                  } transition-colors duration-200`}
                >
                  <span
                    className={
                      item.value
                        ? "bg-[length:0_1px] bg-no-repeat bg-bottom group-hover:bg-[length:100%_1px] bg-gradient-to-r from-white/40 to-white/40 transition-[background-size] duration-300"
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
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 9h18M8 3v4M16 3v4" />
    </svg>
  );
}
function PersonIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
    </svg>
  );
}
function WriteIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 20h4l11-11-4-4L4 16v4z" />
      <path d="M14 6l4 4" />
    </svg>
  );
}
function PhoneIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
    </svg>
  );
}
function PinIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s7-7.5 7-13a7 7 0 1 0-14 0c0 5.5 7 13 7 13z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  );
}
