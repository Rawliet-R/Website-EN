import { STATS } from "@/config/stats";

export default function StatsBand() {
  return (
    <section className="bg-primary">
      <div className="container-edge py-12 sm:py-14">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center sm:text-left">
              <p className="font-display font-extrabold text-3xl sm:text-4xl text-white">
                {stat.value}
              </p>
              <p className="mt-1.5 text-xs sm:text-sm text-white/70">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
