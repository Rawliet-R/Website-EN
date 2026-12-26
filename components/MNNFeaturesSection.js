import Link from "next/link";
import { MNN_FEATURES } from "@/config/mnnFeatures";
import Icon from "./Icon";

export default function MNNFeaturesSection() {
  return (
    <section id="mnn" className="border-b border-paper-line bg-paper-soft scroll-mt-16">
      <div className="container-edge section-pad">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <p className="eyebrow mb-3">Featured App</p>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-ink tracking-tight">
              MNN Learning{" "}
              <span className="font-script font-bold text-primary text-[1.12em]">
                Sora
              </span>{" "}
              — Minna no Nihongo, structured
            </h2>
            <p className="mt-3 text-ink-soft">
              Everything you need to study from lesson 1 to lesson 50, in one app.
            </p>
          </div>
          <Link href="/apk" className="btn-accent shrink-0">
            <Icon name="download" className="w-4 h-4" />
            Download MNN Learning
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {MNN_FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl2 border border-paper-line bg-white p-5 hover:shadow-card hover:-translate-y-0.5 transition-all"
            >
              <span className="w-10 h-10 rounded-xl bg-primary-soft flex items-center justify-center text-primary mb-4">
                <Icon name={feature.icon} className="w-5 h-5" />
              </span>
              <h3 className="font-display font-bold text-sm text-ink mb-1.5">
                {feature.title}
              </h3>
              <p className="text-xs text-ink-soft leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
