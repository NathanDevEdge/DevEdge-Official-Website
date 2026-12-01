import { Link } from "wouter";
import BrandLogo from "@/components/BrandLogo";
import { NAV_LINKS, PORTAL_LOGIN_HREF, SITE } from "@/lib/site";
import { cn } from "@/lib/utils";
import { SERVICES } from "@/data/services";

const columns = [
  {
    heading: "Services",
    links: SERVICES.map((s) => ({ name: s.name, href: `/services/${s.slug}` })),
  },
  {
    heading: "Company",
    links: [...NAV_LINKS.filter((l) => l.name !== "Services"), { name: "Tradeflow", href: "/products/tradeflow" }, { name: "Contact", href: "/contact" }, { name: "Client Portal", href: PORTAL_LOGIN_HREF }],
  },
  {
    heading: "Legal",
    links: [
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Terms of Use", href: "/terms" },
    ],
  },
];

export default function Footer({ className }: { className?: string }) {
  const year = new Date().getFullYear();

  return (
    <footer className={cn("relative overflow-hidden bg-[#1A1008] border-t border-[#2E1F0F] pt-12 md:pt-20 pb-24 lg:pb-10 text-[#F5E6D5]", className)}>
      <div className="container relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-x-6 gap-y-8 md:gap-12 mb-8 md:mb-16">
          <div className="col-span-2">
            <Link href="/" className="inline-flex mb-4 md:mb-6" aria-label="DevEdge home">
              <BrandLogo size="lg" variant="light" />
            </Link>
            <p className="text-[#F5E6D5] text-sm max-w-sm mb-4 md:mb-2 leading-relaxed">
              We build things that actually work.
            </p>
            <p className="hidden md:block text-[#A89070] text-sm max-w-sm mb-8 leading-relaxed">
              Web design, custom software, business systems and marketing
              from Melbourne, for Australian businesses that need results.
            </p>
            <div className="flex flex-col items-start md:gap-2 font-mono text-[13px] md:text-[12px] tracking-wider">
              <a href={`mailto:${SITE.email}`} className="py-2 md:py-0 text-[#A89070] hover:text-primary transition-colors duration-150">
                {SITE.email}
              </a>
              <a href={SITE.phoneHref} className="py-2 md:py-0 text-[#A89070] hover:text-primary transition-colors duration-150">
                {SITE.phone}
              </a>
              <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="py-2 md:py-0 text-[#A89070] hover:text-primary transition-colors duration-150">
                Melbourne CBD, VIC
              </a>
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.heading} className={col.heading === "Legal" ? "col-span-2 md:col-span-1" : undefined}>
              <h2 className="font-mono text-[10px] tracking-widest uppercase text-[#A89070] mb-2 md:mb-6">{col.heading}</h2>
              <ul className={cn("md:space-y-4", col.heading === "Legal" && "flex gap-6 md:block")}>
                {col.links.map((item) => (
                  <li key={item.name}>
                    {/^https?:/.test(item.href) ? (
                      <a href={item.href} className="inline-block py-2.5 md:py-0 text-sm text-[#A89070] hover:text-[#F5E6D5] transition-colors duration-150">
                        {item.name}
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        className="inline-block py-2.5 md:py-0 text-sm text-[#A89070] hover:text-[#F5E6D5] transition-colors duration-150"
                      >
                        {item.name}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Giant wordmark */}
        <div className="hidden md:block relative overflow-hidden border-t border-[#2E1F0F] pt-12">
          <span
            className="font-display font-black select-none block text-center leading-none"
            style={{ fontSize: "clamp(80px, 16vw, 200px)", color: "rgba(46,31,15,0.8)", letterSpacing: "-0.02em" }}
            aria-hidden
          >
            DEVEDGE
          </span>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 md:pt-8 border-t border-[#2E1F0F] md:border-0 flex flex-col md:flex-row justify-between items-center gap-4 font-mono text-[11px] text-[#A89070]">
          <div>
            © {year} DevEdge{SITE.abn && <> · ABN {SITE.abn}</>}
          </div>
          <div>Built by us. Obviously.</div>
        </div>
      </div>
    </footer>
  );
}
