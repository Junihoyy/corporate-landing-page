"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

interface NavLinkItem {
  label: string;
  href: string;
}

interface NavActionItem {
  label: string;
  href: string;
  icon: string;
  iconWidth: number;
  iconHeight: number;
}

const NAV_LINKS: NavLinkItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Shop", href: "/shop" },
  { label: "Project", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

const NAV_ACTIONS: NavActionItem[] = [
  {
    label: "Favorites",
    href: "/favorites",
    icon: "/images/home/navbar-icon-favorite.svg",
    iconWidth: 24,
    iconHeight: 24,
  },
  {
    label: "Shopping Cart",
    href: "/cart",
    icon: "/images/home/navbar-icon-cart.svg",
    iconWidth: 24,
    iconHeight: 24,
  },
  {
    label: "Account",
    href: "/account",
    icon: "/images/home/navbar-icon-user.svg",
    iconWidth: 16,
    iconHeight: 19,
  },
];

const SEARCH_SUGGESTIONS = [
  "Stainless Steel Tables",
  "Exhaust Hoods",
  "Cabinet Sinks",
  "Chillers",
  "Custom Furniture",
];

const STYLES = `
@keyframes nav-drop {
  from { transform: translateY(-14px); opacity: 0; }
  to { transform: none; opacity: 1; }
}
@keyframes nav-item-in {
  from { transform: translateX(-16px); opacity: 0; }
  to { transform: none; opacity: 1; }
}
.nav-drop { animation: nav-drop 0.7s cubic-bezier(0.22, 1, 0.36, 1) both; }
.nav-item-in { animation: nav-item-in 0.5s cubic-bezier(0.22, 1, 0.36, 1) both; }
@media (prefers-reduced-motion: reduce) {
  .nav-drop, .nav-item-in { animation: none; }
}
`;

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const progressRef = useRef<HTMLSpanElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const isActiveLink = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  // Header menyusut + progress bar scroll
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      setScrolled(y > 8);
      const max =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, y / max) : 0;
      progressRef.current?.style.setProperty(
        "transform",
        `scaleX(${progress})`,
      );
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Escape menutup search & menu mobile
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Fokus otomatis ke input saat search dibuka
  useEffect(() => {
    if (!searchOpen) return;
    const t = window.setTimeout(() => searchInputRef.current?.focus(), 250);
    return () => window.clearTimeout(t);
  }, [searchOpen]);

  return (
    <header
      className={`nav-drop sticky top-0 z-20 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/85 shadow-[0_10px_30px_-18px_rgba(9,32,63,0.45)] backdrop-blur-md"
          : "bg-white shadow-xs"
      }`}
    >
      <style>{STYLES}</style>

      <div
        className={`mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 px-6 transition-[height] duration-300 sm:px-12 lg:px-[70px] ${
          scrolled ? "h-[68px] lg:h-[76px]" : "h-[76px] lg:h-[100px]"
        }`}
      >
        {/* Brand Logo */}
        <Link
          href="/"
          className="group inline-flex shrink-0 items-center gap-[18px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#224b8b]"
        >
          <Image
            src="/images/home/navbar-logo.svg"
            alt="Erindotama logo"
            width={40}
            height={40}
            priority
            className="size-[34px] shrink-0 transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110 sm:size-[40px]"
          />
          <span className="font-poppins text-[19px] font-semibold leading-[24px] tracking-wide text-[#224b8b] transition-[letter-spacing] duration-500 group-hover:tracking-[0.12em] sm:text-[22px]">
            ERINDOTAMA
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden lg:block">
          <ul className="flex items-center gap-[33px] p-[10px]">
            {NAV_LINKS.map((item) => {
              const active = isActiveLink(item.href);
              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative inline-block py-1 font-poppins text-[17px] leading-normal transition-colors after:absolute after:-bottom-0.5 after:left-0 after:h-[2px] after:w-full after:origin-left after:rounded-full after:bg-[#f4a261] after:transition-transform after:duration-300 after:ease-out hover:text-[#224b8b] hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#224b8b] ${
                      active
                        ? "font-bold text-[#224b8b] after:scale-x-100"
                        : "font-normal text-[#09203f] after:scale-x-0"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right Utility Icons & Mobile Menu Toggle */}
        <div className="flex items-center gap-3 sm:gap-[18px]">
          <button
            type="button"
            aria-label={searchOpen ? "Close search" : "Open search"}
            aria-expanded={searchOpen}
            aria-controls="navbar-search-panel"
            onClick={() => setSearchOpen((prev) => !prev)}
            className={`inline-flex size-10 cursor-pointer items-center justify-center rounded-full transition-all duration-300 hover:bg-[#537895]/10 focus-visible:outline-2 focus-visible:outline-[#224b8b] ${
              searchOpen ? "rotate-90 bg-[#537895]/10" : ""
            }`}
          >
            <Image
              src="/images/home/navbar-icon-search.svg"
              alt=""
              width={24}
              height={24}
              aria-hidden="true"
              className="size-[22px] sm:size-[24px]"
            />
          </button>

          {NAV_ACTIONS.map((action) => (
            <Link
              key={action.label}
              href={action.href}
              aria-label={action.label}
              className="inline-flex size-10 items-center justify-center rounded-full transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#537895]/10 focus-visible:outline-2 focus-visible:outline-[#224b8b]"
            >
              <Image
                src={action.icon}
                alt=""
                width={action.iconWidth}
                height={action.iconHeight}
                aria-hidden="true"
                className="h-auto max-h-[24px] w-auto max-w-[24px]"
              />
            </Link>
          ))}

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="navbar-mobile-panel"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex size-10 cursor-pointer flex-col items-center justify-center gap-[5px] rounded-full border border-[#d9d9d9] transition-colors hover:border-[#537895] lg:hidden"
          >
            <span
              className={`block h-[2px] w-5 rounded bg-[#09203f] transition-transform duration-300 ${
                mobileMenuOpen ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-[2px] w-5 rounded bg-[#09203f] transition-opacity duration-300 ${
                mobileMenuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-[2px] w-5 rounded bg-[#09203f] transition-transform duration-300 ${
                mobileMenuOpen ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Expandable Search Bar */}
      <div
        id="navbar-search-panel"
        aria-hidden={!searchOpen}
        className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          searchOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="border-t border-[#e5e7eb] bg-[#f8fafc] px-6 py-4 sm:px-12 lg:px-[70px]">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSearchOpen(false);
              }}
              className="mx-auto flex max-w-[1300px] items-center gap-3"
            >
              <label htmlFor="navbar-search-input" className="sr-only">
                Search products or services
              </label>
              <input
                ref={searchInputRef}
                id="navbar-search-input"
                type="search"
                tabIndex={searchOpen ? 0 : -1}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search kitchen equipment, services, or projects..."
                className="h-11 w-full rounded-full border border-[#d1d5db] bg-white px-5 font-poppins text-sm text-[#09203f] shadow-sm transition-all placeholder:text-[#898989] focus:border-[#f4a261] focus:shadow-[0_0_0_4px_rgba(244,162,97,0.25)] focus:outline-none"
              />
              <button
                type="submit"
                tabIndex={searchOpen ? 0 : -1}
                className="h-11 shrink-0 cursor-pointer rounded-full bg-[#537895] px-6 font-poppins text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#466883] hover:shadow-[0_10px_20px_-10px_rgba(83,120,149,0.9)]"
              >
                Search
              </button>
            </form>

            <ul className="mx-auto mt-3 flex max-w-[1300px] flex-wrap items-center gap-2">
              <li className="font-poppins text-xs font-medium text-[#626363]">
                Popular:
              </li>
              {SEARCH_SUGGESTIONS.map((term) => (
                <li key={term}>
                  <button
                    type="button"
                    tabIndex={searchOpen ? 0 : -1}
                    onClick={() => {
                      setSearchQuery(term);
                      searchInputRef.current?.focus();
                    }}
                    className="cursor-pointer rounded-full border border-[#d9d9d9] bg-white px-3 py-1 font-poppins text-xs text-[#537895] transition-all duration-200 hover:border-[#f4a261] hover:bg-[#f4a261] hover:text-white"
                  >
                    {term}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      <nav
        id="navbar-mobile-panel"
        aria-label="Mobile navigation"
        aria-hidden={!mobileMenuOpen}
        className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
          mobileMenuOpen
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <ul className="flex flex-col gap-1 border-t border-[#e5e7eb] bg-white px-6 py-4 sm:px-12">
            {NAV_LINKS.map((item, index) => {
              const active = isActiveLink(item.href);
              return (
                <li
                  key={item.label}
                  className={mobileMenuOpen ? "nav-item-in" : ""}
                  style={{ animationDelay: `${index * 60}ms` }}
                >
                  <Link
                    href={item.href}
                    tabIndex={mobileMenuOpen ? 0 : -1}
                    onClick={() => setMobileMenuOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between rounded-xl px-3 py-2.5 font-poppins text-[16px] transition-colors hover:bg-[#537895]/10 ${
                      active
                        ? "bg-[#537895]/10 font-bold text-[#224b8b]"
                        : "font-normal text-[#09203f]"
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`size-2 rounded-full bg-[#f4a261] transition-transform duration-300 ${
                        active ? "scale-100" : "scale-0"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      {/* Scroll progress */}
      <span
        ref={progressRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#537895] via-[#f4a261] to-[#f4a261] will-change-transform"
      />
    </header>
  );
}
