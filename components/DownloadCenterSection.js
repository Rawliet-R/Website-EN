"use client";

import { useMemo, useState } from "react";
import { APPS_LIST } from "@/config/apps";
import AppDownloadCard from "./AppDownloadCard";
import Icon from "./Icon";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "active", label: "Available" },
  { key: "coming-soon", label: "Coming Soon" }
];

export default function DownloadCenterSection({ showHeading = true }) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");

  const filtered = useMemo(() => {
    return APPS_LIST.filter((app) => {
      const matchSearch = app.name.toLowerCase().includes(search.trim().toLowerCase());
      const matchStatus = status === "all" || app.status === status;
      return matchSearch && matchStatus;
    });
  }, [search, status]);

  return (
    <section className="border-b border-paper-line">
      <div className="container-edge section-pad">
        {showHeading && (
          <div className="max-w-xl mb-10">
            <p className="eyebrow mb-3">Download Center</p>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-ink tracking-tight">
              All Rawliet apps, one download hub
            </h2>
            <p className="mt-3 text-ink-soft">
              The red button is the download that matches your device (detected automatically).
            </p>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <div className="relative flex-1 sm:max-w-xs">
            <Icon
              name="search"
              className="w-4 h-4 text-ink-faint absolute left-3.5 top-1/2 -translate-y-1/2"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search apps..."
              className="w-full rounded-lg border border-paper-line pl-10 pr-3 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:outline-none focus:border-primary"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                onClick={() => setStatus(f.key)}
                className={`px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                  status === f.key
                    ? "bg-primary text-white"
                    : "bg-paper-soft text-ink-soft hover:bg-primary-soft hover:text-primary"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <p className="text-sm text-ink-faint">No apps match your search.</p>
        ) : (
          <div className="grid sm:grid-cols-2 gap-5">
            {filtered.map((app) => (
              <AppDownloadCard key={app.id} app={app} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
