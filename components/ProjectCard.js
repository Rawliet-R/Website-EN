import Link from "next/link";
import Icon from "./Icon";

export default function ProjectCard({ project }) {
  const isFree = project.status === "active";

  return (
    <div className="flex flex-col rounded-xl2 border border-paper-line bg-white overflow-hidden transition-all hover:shadow-cardHover">
      <div className="relative bg-primary-soft p-8 flex items-center justify-center">
        <Icon name={project.icon} className="w-12 h-12 text-primary" strokeWidth={1.4} />
        <span
          className={`absolute -bottom-4 right-5 w-12 h-12 rounded-full flex items-center justify-center text-[0.65rem] font-bold shadow-pop ${
            isFree ? "bg-primary text-white" : "bg-white text-ink-faint border border-paper-line"
          }`}
        >
          {isFree ? "LIVE" : "SOON"}
        </span>
      </div>

      <div className="p-6 pt-7 flex flex-col flex-1">
        <h3 className="font-display font-bold text-base text-ink mb-2">{project.name}</h3>
        <p className="text-sm text-ink-soft leading-relaxed flex-1">{project.description}</p>

        <div className="mt-5 flex items-center gap-2.5">
          <Link
            href={project.detailUrl}
            className="text-sm font-semibold text-ink inline-flex items-center gap-1.5 hover:gap-2.5 hover:text-primary transition-all"
          >
            Detail
            <Icon name="arrowRight" className="w-3.5 h-3.5" />
          </Link>

          {project.status === "active" && (
            <Link
              href="/apk"
              className="ml-auto inline-flex items-center gap-1.5 text-sm font-semibold bg-accent text-white px-3.5 py-2 rounded-lg hover:bg-accent-dark transition-colors"
            >
              <Icon name="download" className="w-3.5 h-3.5" />
              Download
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
