export default function InstallGuide({ title, subtitle, steps, accentIcon }) {
  return (
    <div className="rounded-xl2 border border-paper-line bg-white p-6 sm:p-7">
      <div className="flex items-center gap-3 mb-6">
        <span className="w-10 h-10 rounded-xl bg-primary-soft flex items-center justify-center shrink-0">
          {accentIcon}
        </span>
        <div>
          <h3 className="font-display font-bold text-lg text-ink">{title}</h3>
          {subtitle && <p className="text-xs text-ink-faint">{subtitle}</p>}
        </div>
      </div>

      <ol className="space-y-4">
        {steps.map((step, index) => (
          <li key={step.title} className="flex gap-4">
            <span className="w-7 h-7 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center shrink-0">
              {index + 1}
            </span>
            <div>
              <p className="text-sm font-semibold text-ink">{step.title}</p>
              <p className="text-sm text-ink-soft mt-0.5 leading-relaxed">
                {step.description}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
