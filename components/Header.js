"use client";

import Link from "next/link";
import { useState } from "react";
import Icon from "./Icon";

const NAV_LINKS = [
  { label: "Apps", href: "/#apps" },
  { label: "MNN Learning", href: "/#mnn" },
  { label: "FAQ", href: "/#faq" },
  { label: "Support", href: "/support" }
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 topbar-bg text-white border-b border-white/10">
      <div className="container-edge flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-2 group min-w-0 shrink">
          <img
            src="/icons/logo.png"
            alt="Rawliet.EN"
            className="w-9 h-9 rounded-xl object-cover shrink-0"
          />
          <span className="font-display font-extrabold text-[0.95rem] sm:text-[1.05rem] tracking-tight text-white truncate">
            Rawliet<span className="text-primary-light">.EN</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-white/80 hover:text-white transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link href="/apk" className="inline-flex items-center gap-2 rounded-xl bg-white text-primary text-sm font-bold py-2.5 px-4 shadow-card hover:bg-primary-soft transition-colors">
            <Icon name="download" className="w-4 h-4" />
            Download Apps
          </Link>
        </div>

        <div className="md:hidden flex items-center gap-2 shrink-0">
          <Link href="/apk" className="inline-flex items-center gap-1.5 rounded-xl bg-white text-primary text-xs font-bold py-2 px-3 shadow-card hover:bg-primary-soft transition-colors shrink-0 whitespace-nowrap">
            <Icon name="download" className="w-3.5 h-3.5" />
            Download
          </Link>
          <button
            className="w-10 h-10 shrink-0 flex items-center justify-center rounded-lg border border-white/30"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <Icon name={open ? "close" : "menu"} className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-white/10 bg-primary-dark">
          <div className="container-edge py-4 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-2.5 text-sm font-semibold text-white/85 hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
