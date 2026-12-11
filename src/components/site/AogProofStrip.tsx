import { Clock3, FileCheck2, Mail, MessageCircle, Phone } from "lucide-react";

export const AOG_HOTLINE = "+44 7402 465 194";
export const AOG_HOTLINE_TEL = "+447402465194";
export const AOG_EMAIL = "aog@aircraftprogram.com";

/**
 * Proof above the fold for AOG pages: how to reach the desk, how fast it
 * answers and what paperwork is checked. Sits inside a dark hero.
 */
export function AogProofStrip({
  className = "",
  wide = false,
  hideOnMobile = false,
}: {
  className?: string;
  /** Four across on large screens; use only in wide (max-w-7xl) heroes. */
  wide?: boolean;
  /** Hide on phones, where the bottom contact bar already shows these. */
  hideOnMobile?: boolean;
}) {
  const item = "flex items-start gap-3 rounded-sm border border-white/10 bg-white/[0.04] p-4";
  const label = "text-[10px] font-semibold uppercase tracking-[0.18em] text-white/50";
  return (
    <div
      className={`${hideOnMobile ? "hidden sm:grid" : "grid"} gap-3 text-left sm:grid-cols-2 ${wide ? "lg:grid-cols-4" : ""} ${className}`}
    >
      <div className={item}>
        <Phone className="mt-0.5 h-4 w-4 flex-none text-accent" />
        <div>
          <div className={label}>24/7 AOG hotline</div>
          <a
            href={`tel:${AOG_HOTLINE_TEL}`}
            className="mt-1 block text-sm font-semibold text-white hover:underline"
          >
            {AOG_HOTLINE}
          </a>
          <a
            href={`https://wa.me/${AOG_HOTLINE_TEL.slice(1)}`}
            target="_blank"
            rel="noreferrer"
            className="mt-0.5 inline-flex items-center gap-1 text-xs text-white/60 hover:text-white"
          >
            <MessageCircle className="h-3 w-3" /> Also on WhatsApp
          </a>
        </div>
      </div>
      <div className={item}>
        <Mail className="mt-0.5 h-4 w-4 flex-none text-accent" />
        <div>
          <div className={label}>AOG dispatch email</div>
          <a
            href={`mailto:${AOG_EMAIL}`}
            className="mt-1 block break-words text-sm font-semibold text-white hover:underline"
          >
            {AOG_EMAIL}
          </a>
          <div className="mt-0.5 text-xs text-white/60">Active AOG only</div>
        </div>
      </div>
      <div className={item}>
        <Clock3 className="mt-0.5 h-4 w-4 flex-none text-accent" />
        <div>
          <div className={label}>Response</div>
          <div className="mt-1 text-sm font-semibold text-white">Answered within minutes</div>
          <div className="mt-0.5 text-xs text-white/60">24 hours a day, 365 days a year</div>
        </div>
      </div>
      <div className={item}>
        <FileCheck2 className="mt-0.5 h-4 w-4 flex-none text-accent" />
        <div>
          <div className={label}>Paperwork checked</div>
          <div className="mt-1 text-sm font-semibold text-white">EASA · FAA · UK CAA</div>
          <div className="mt-0.5 text-xs text-white/60">
            Form 1 or 8130-3 verified before dispatch
          </div>
        </div>
      </div>
    </div>
  );
}
