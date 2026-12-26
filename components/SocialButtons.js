import { SOCIALS } from "@/config/socials";
import Icon from "./Icon";

export default function SocialButtons({ variant = "default" }) {
  const items = Object.values(SOCIALS);

  if (variant === "compact") {
    return (
      <div className="flex flex-wrap gap-3">
        {items.map((s) => (
          <a
            key={s.label}
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={s.label}
            className="w-10 h-10 rounded-full border border-paper-line flex items-center justify-center text-ink-soft hover:text-white hover:bg-primary hover:border-primary transition-colors"
          >
            <Icon name={s.icon} className="w-4.5 h-4.5" />
          </a>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
      {items.map((s) => (
        <a
          key={s.label}
          href={s.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 rounded-xl border border-paper-line bg-white px-4 py-3.5 hover:border-primary hover:shadow-card transition-all"
        >
          <span className="w-9 h-9 rounded-full bg-primary-soft flex items-center justify-center text-primary shrink-0">
            <Icon name={s.icon} className="w-4.5 h-4.5" />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-semibold text-ink truncate">{s.label}</span>
            <span className="block text-xs text-ink-faint truncate">{s.handle}</span>
          </span>
        </a>
      ))}
    </div>
  );
}
