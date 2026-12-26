import Link from "next/link";
import { SOCIALS } from "@/config/socials";
import Icon from "./Icon";

export default function Footer() {
  const socialItems = Object.values(SOCIALS);

  return (
    <footer
      className="text-white bg-cover bg-center"
      style={{
        backgroundImage:
          "linear-gradient(rgba(16,33,63,0.80), rgba(16,33,63,0.93)), url(/brand/ornament-dark-biru.jpeg)"
      }}
    >
      <div className="container-edge py-14">
        <div className="grid sm:grid-cols-[1.2fr_1fr] gap-10">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5 mb-3">
              <img
                src="/icons/logo.png"
                alt="Rawliet.EN"
                className="w-9 h-9 rounded-xl object-cover shrink-0"
              />
              <span className="font-display font-extrabold text-lg tracking-tight">
                Rawliet<span className="text-primary-light">.EN</span>
              </span>
            </Link>
            <p className="text-sm text-white/60 max-w-xs leading-relaxed">
              Japanese learning platform and download hub for apps by Rawliet.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-white/50 mb-4">
              Follow us
            </p>
            <div className="flex flex-wrap gap-3">
              {socialItems.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:bg-primary hover:border-primary transition-colors"
                >
                  <Icon name={s.icon} className="w-4.5 h-4.5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/40">
          <p>© {new Date().getFullYear()} Rawliet.EN. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/" className="hover:text-white/70">Home</Link>
            <Link href="/apk" className="hover:text-white/70">Download</Link>
            <Link href="/support" className="hover:text-white/70">Support</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
