import Link from "next/link";
import { UPDATES } from "@/config/updates";
import Icon from "./Icon";

export default function UpdatesSection() {
  return (
    <section className="border-b border-paper-line bg-paper-soft">
      <div className="container-edge section-pad">
        <div className="max-w-xl mb-10">
          <p className="eyebrow mb-3">Changelog</p>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-ink tracking-tight">
            Latest updates
          </h2>
          <p className="mt-3 text-ink-soft">
            The apps keep improving. Here are the newest updates.
          </p>
        </div>

        <div className="space-y-4">
          {UPDATES.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="flex flex-col sm:flex-row sm:items-center gap-4 rounded-xl2 bg-white border border-paper-line p-5 hover:shadow-card hover:border-primary/40 transition-all"
            >
              <span className="w-14 h-14 rounded-xl bg-primary-soft flex items-center justify-center text-primary shrink-0">
                <Icon name="check" className="w-6 h-6" />
              </span>

              <div className="flex-1 min-w-0">
                <span className="pill bg-primary-soft text-primary mb-1.5">{item.app}</span>
                <p className="font-display font-bold text-sm sm:text-base text-ink">
                  {item.title}
                </p>
                <p className="text-xs sm:text-sm text-ink-soft mt-0.5 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="flex sm:flex-col gap-4 sm:gap-1 sm:text-right shrink-0 sm:pl-4">
                <div>
                  <p className="text-[0.65rem] uppercase tracking-wide text-ink-faint">Date</p>
                  <p className="text-xs sm:text-sm font-semibold text-ink">{item.date}</p>
                </div>
                <div>
                  <p className="text-[0.65rem] uppercase tracking-wide text-ink-faint">Version</p>
                  <p className="text-xs sm:text-sm font-semibold text-ink">{item.version}</p>
                </div>
              </div>

              <span className="hidden sm:flex w-10 h-10 rounded-full bg-primary text-white items-center justify-center shrink-0">
                <Icon name="arrowRight" className="w-4 h-4" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
