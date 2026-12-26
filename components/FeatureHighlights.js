import { HIGHLIGHTS } from "@/config/highlights";
import Icon from "./Icon";

export default function FeatureHighlights() {
  return (
    <section className="border-b border-paper-line">
      <div className="container-edge section-pad !pb-0 sm:!pb-0">
        <div className="grid sm:grid-cols-3 gap-x-6 gap-y-10 pb-16 sm:pb-20">
          {HIGHLIGHTS.map((item) => (
            <div
              key={item.title}
              className="relative rounded-xl2 bg-paper-soft p-6 pt-9"
            >
              <span className="absolute -top-7 right-6 w-16 h-16 rounded-full bg-primary flex items-center justify-center text-white shadow-pop">
                <Icon name={item.icon} className="w-7 h-7" strokeWidth={1.6} />
              </span>
              <h3 className="font-display font-bold text-base text-ink mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-ink-soft leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
