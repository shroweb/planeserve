import { Link } from "@tanstack/react-router";
import { MessageCircle, Phone, Send } from "lucide-react";
import { AOG_HOTLINE_TEL } from "@/components/site/AogProofStrip";

/** Bottom action bar on phones: call, WhatsApp or request, always one tap away. */
export function AogMobileBar() {
  const btn =
    "flex flex-1 flex-col items-center justify-center gap-0.5 py-2.5 text-[11px] font-semibold";
  return (
    <nav
      aria-label="AOG quick contact"
      className="fixed inset-x-0 bottom-0 z-40 flex border-t border-white/10 bg-[#001b2e] pb-[env(safe-area-inset-bottom)] text-white md:hidden"
    >
      <a href={`tel:${AOG_HOTLINE_TEL}`} className={`${btn} bg-red-600`}>
        <Phone className="h-4 w-4" /> Call 24/7
      </a>
      <a
        href={`https://wa.me/${AOG_HOTLINE_TEL.slice(1)}`}
        target="_blank"
        rel="noreferrer"
        className={btn}
      >
        <MessageCircle className="h-4 w-4" /> WhatsApp
      </a>
      <Link to="/aog-request" hash="request-form" className={btn}>
        <Send className="h-4 w-4" /> AOG request
      </Link>
    </nav>
  );
}
