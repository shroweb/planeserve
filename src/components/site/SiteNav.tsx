import { useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import * as NavigationMenu from "@radix-ui/react-navigation-menu";
import { ChevronDown, Menu, X } from "lucide-react";
import { PlaneServeLogo } from "@/components/site/PlaneServeLogo";
import { cn } from "@/lib/utils";

type NavLink = { to: string; label: string; description?: string };
type NavGroup = { label: string; items: NavLink[] };

const navEntries: (NavLink | NavGroup)[] = [
  { to: "/how-it-works", label: "How It Works" },
  {
    label: "Services",
    items: [
      { to: "/aog", label: "AOG Service", description: "Urgent help for grounded aircraft" },
      { to: "/parts-sourcing", label: "Parts Desk", description: "Ask us to find a part for you" },
      { to: "/services", label: "All Services", description: "Everything the program covers" },
    ],
  },
  { to: "/parts-list", label: "Parts List" },
  { to: "/pricing", label: "Pricing" },
  {
    label: "Company",
    items: [
      { to: "/about", label: "About", description: "Who we are and how we work" },
      { to: "/blog", label: "Insights", description: "Guides on AOG, parts and paperwork" },
      { to: "/contact", label: "Contact", description: "Talk to the team" },
    ],
  },
];

// The mobile menu has room for a plain list, so it stays flat.
const mobileLinks: NavLink[] = [
  { to: "/about", label: "About" },
  { to: "/how-it-works", label: "How It Works" },
  { to: "/aog", label: "AOG Service" },
  { to: "/services", label: "Services" },
  { to: "/parts-sourcing", label: "Parts Desk" },
  { to: "/parts-list", label: "Parts List" },
  { to: "/pricing", label: "Pricing" },
  { to: "/blog", label: "Insights" },
  { to: "/contact", label: "Contact" },
];

const topLevelClass =
  "text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground";

function isActivePath(pathname: string, to: string) {
  return pathname === to || pathname.startsWith(`${to}/`);
}

function DesktopNavGroup({ group }: { group: NavGroup }) {
  const { pathname } = useLocation();
  const active = group.items.some((i) => isActivePath(pathname, i.to));

  return (
    <NavigationMenu.Item className="relative">
      <NavigationMenu.Trigger
        // Hovering already opens the menu, so a mouse click should not close it again.
        onClick={(e) => {
          const { pointerType } = e.nativeEvent as PointerEvent;
          if (pointerType === "mouse" && e.currentTarget.dataset.state === "open") {
            e.preventDefault();
          }
        }}
        className={cn(
          topLevelClass,
          "group flex items-center gap-1 data-[state=open]:text-foreground",
          active && "text-foreground",
        )}
      >
        {group.label}
        <ChevronDown
          className="h-3.5 w-3.5 transition-transform group-data-[state=open]:rotate-180"
          aria-hidden="true"
        />
      </NavigationMenu.Trigger>
      {/* The top padding bridges the gap so the menu stays open as the pointer moves down. */}
      <NavigationMenu.Content className="absolute left-1/2 top-full z-50 w-72 -translate-x-1/2 pt-4">
        <ul className="rounded-sm border border-border bg-card p-2 shadow-xl">
          {group.items.map((item) => (
            <li key={item.to}>
              <NavigationMenu.Link asChild active={isActivePath(pathname, item.to)}>
                <Link
                  to={item.to}
                  className="block rounded-sm px-3 py-2.5 transition-colors hover:bg-muted"
                  activeProps={{ className: "bg-muted" }}
                >
                  <span className="block text-[13px] font-medium text-foreground">
                    {item.label}
                  </span>
                  <span className="mt-0.5 block text-xs text-muted-foreground">
                    {item.description}
                  </span>
                </Link>
              </NavigationMenu.Link>
            </li>
          ))}
        </ul>
      </NavigationMenu.Content>
    </NavigationMenu.Item>
  );
}

export function SiteNav() {
  const [mobileOpen, setMobileOpen] = useState(false);

  function close() {
    setMobileOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 bg-background/90 backdrop-blur-xl relative border-b border-border">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
        <PlaneServeLogo
          to="/"
          onClick={close}
          wordClassName="text-base font-semibold tracking-tight text-foreground"
        />

        <NavigationMenu.Root aria-label="Main" className="hidden lg:block">
          <NavigationMenu.List className="flex items-center gap-7">
            {navEntries.map((entry) =>
              "items" in entry ? (
                <DesktopNavGroup key={entry.label} group={entry} />
              ) : (
                <NavigationMenu.Item key={entry.to}>
                  <Link
                    to={entry.to}
                    className={cn("block", topLevelClass)}
                    activeProps={{ className: "text-foreground" }}
                  >
                    {entry.label}
                  </Link>
                </NavigationMenu.Item>
              ),
            )}
          </NavigationMenu.List>
        </NavigationMenu.Root>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to="/login"
            className="text-[13px] font-medium text-muted-foreground hover:text-foreground"
          >
            Sign in
          </Link>
          <Link
            to="/parts-sourcing"
            className="rounded-sm border border-border bg-background hover:bg-muted px-3.5 py-2 text-[13px] font-medium text-foreground transition-colors"
          >
            Request a Part
          </Link>
          <Link
            to="/enrol"
            className="rounded-sm bg-[#001b2e] hover:bg-[#002845] px-4 py-2 text-[13px] font-semibold text-white transition-colors shadow-xs"
          >
            Enrol Aircraft
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((o) => !o)}
          className="flex h-10 w-10 items-center justify-center rounded-sm border border-border text-foreground lg:hidden"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="absolute inset-x-0 top-full z-50 border-t border-border bg-card shadow-xl lg:hidden">
          <div className="p-3">
            {mobileLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={close}
                className="block rounded-sm px-3 py-2.5 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
                activeProps={{ className: "text-foreground bg-muted" }}
              >
                {l.label}
              </Link>
            ))}
            <div className="mt-2 border-t border-border pt-2 space-y-1">
              <Link
                to="/parts-sourcing"
                onClick={close}
                className="block rounded-sm px-3 py-2.5 text-sm font-medium text-foreground hover:bg-muted"
              >
                Request a Part
              </Link>
              <Link
                to="/enrol"
                onClick={close}
                className="block rounded-sm px-3 py-2.5 text-sm font-semibold text-white bg-[#001b2e] hover:bg-[#002845]"
              >
                Enrol Aircraft
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
