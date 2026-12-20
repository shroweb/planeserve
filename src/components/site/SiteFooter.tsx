import { Link } from "@tanstack/react-router";
import { ExternalLink, Linkedin } from "lucide-react";
import { PlaneServeLogo } from "@/components/site/PlaneServeLogo";

export function SiteFooter() {
  return (
    <footer className="brand-dark border-t border-white/10 bg-[#001b2e] text-[oklch(0.85_0.005_90)]">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <PlaneServeLogo variant="white" />
            <p className="mt-3 text-xs leading-relaxed text-white/50">
              A program for aircraft owners and operators that puts the aircraft record, contacts,
              and AOG parts desk in place before the request arrives.
            </p>
            <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-accent/70">
              AOG Cover & Intelligence — The Aircraft Enrolment Program
            </p>
          </div>

          <FooterCol
            title="Product"
            items={[
              { to: "/how-it-works", label: "How it works" },
              { to: "/aog", label: "AOG service" },
              { to: "/services", label: "Services" },
              { to: "/parts-sourcing", label: "Parts Sourcing Desk" },
              { to: "/parts-passport", label: "Parts Passport" },
              { to: "/parts-list", label: "Parts in stock" },
              { to: "/aog-support", label: "AOG support by airport" },
              { to: "/aog-faq", label: "AOG FAQ" },
              { to: "/parts-sourcing", label: "Surplus Inventory Purchasing" },
              { to: "/pricing", label: "Pricing" },
              { to: "/enrol", label: "Enrol aircraft" },
            ]}
          />
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-wider text-white/40 mb-3">
              Owner and operator
            </div>
            <ul className="space-y-2.5">
              <li>
                <Link
                  to="/aog-request"
                  className="inline-flex items-center gap-2 rounded-sm bg-accent px-3 py-1.5 text-xs font-bold text-white uppercase tracking-wider hover:opacity-90 transition-opacity"
                >
                  Submit AOG
                </Link>
              </li>
              {[
                { to: "/login", label: "Owner/operator sign in" },
                { to: "/aircraft", label: "Aircraft profiles" },
                { to: "/parts-sourcing", label: "Sell surplus inventory" },
                { to: "/dashboard", label: "Documents" },
              ].map((i) => (
                <li key={i.label}>
                  <Link
                    to={i.to}
                    className="text-sm text-white/55 hover:text-white transition-colors"
                  >
                    {i.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <FooterCol
            title="Network"
            items={[
              { to: "/supplier/login", label: "Supplier portal" },
              { to: "/suppliers/apply", label: "Become a supplier" },
              { to: "/services", label: "Coverage" },
              { to: "/how-it-works", label: "Trace standards" },
            ]}
          />
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-wider text-white/40 mb-3">
              Company
            </div>
            <ul className="space-y-2.5">
              {[
                { to: "/about", label: "About" },
                { to: "/blog", label: "Blog" },
                { to: "/contact", label: "Contact" },
              ].map((i) => (
                <li key={i.label}>
                  <Link
                    to={i.to}
                    className="text-sm text-white/55 hover:text-white transition-colors"
                  >
                    {i.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href="https://linkedin.com/company/aircraft-program"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-white/55 hover:text-white transition-colors"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-3 px-6 py-5">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs text-white/35">
            <span>
              © {new Date().getFullYear()} Aircraft Program. Part of{" "}
              <a
                href="https://moonjetgroup.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors"
              >
                Moon Jet Group
              </a>
              . All rights reserved.
            </span>
            <span>·</span>
            <Link to="/subscriber-agreement" className="hover:text-white transition-colors">
              Terms & Conditions
            </Link>
            <span>·</span>
            <Link to="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-white/25 tracking-wide">
            <span className="font-medium text-success">Desk active · 24/7 controller cover</span>
            <a
              href="https://shroweb.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.3em] text-white transition-opacity hover:opacity-80"
            >
              Developed by Shro Web
              <ExternalLink className="h-2.5 w-2.5" strokeWidth={3} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: { to: string; label: string }[] }) {
  return (
    <div>
      <div className="text-[10px] font-semibold uppercase tracking-wider text-white/40 mb-3">
        {title}
      </div>
      <ul className="space-y-2.5">
        {items.map((i) => (
          <li key={i.label}>
            <Link to={i.to} className="text-sm text-white/55 hover:text-white transition-colors">
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
