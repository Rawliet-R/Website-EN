"use client";

import { useEffect, useState } from "react";
import { doc, setDoc, increment, onSnapshot } from "firebase/firestore";
import { db } from "@/config/firebase";
import { logEvent } from "@/config/firebase";
import { DOWNLOAD_BASELINE } from "@/config/downloadBaseline";
import Icon from "./Icon";

const PLATFORM_ICON = {
  android: "android",
  windows: "windows",
  ios: "apple"
};

// Label tombol: jelas bilang "Download"/"Install" + untuk perangkat apa.
// Android = file .apk asli; Windows & iOS = web app (PWA) yang dibuka lewat browser.
const PLATFORM_NAME = { android: "Android", windows: "Windows", ios: "iPhone / iPad" };
const PRIMARY_LABEL = {
  android: "Download for Android",
  windows: "Install for Windows",
  ios: "Install for iPhone / iPad"
};
const PRIMARY_HINT = {
  android: "APK file",
  windows: "Via browser, as a web app",
  ios: "Via Safari, as a web app"
};
const SHORT_LABEL = { android: "Download APK", windows: "Install web app", ios: "Install web app" };

function detectPlatform() {
  if (typeof navigator === "undefined") return null;
  const ua = navigator.userAgent || navigator.vendor || "";
  if (/android/i.test(ua)) return "android";
  if (/iPad|iPhone|iPod/i.test(ua)) return "ios";
  if (/Win/i.test(ua)) return "windows";
  return null;
}

// Nambah counter Firestore per platform. Field "android" = download .apk asli,
// "windows"/"ios" = klik redirect ke web app. Ketiganya digabung (dijumlah)
// buat angka "diunduh" yang ditampilkan publik di kartu.
function bumpClickCount(appId, platformKey) {
  setDoc(doc(db, "downloadStats", appId), { [platformKey]: increment(1) }, { merge: true }).catch(
    (err) => console.error("Failed to record click:", err)
  );
}

export default function AppDownloadCard({ app }) {
  const [detected, setDetected] = useState(null);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    setDetected(detectPlatform());
  }, []);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      doc(db, "downloadStats", app.id),
      (snap) => setStats(snap.exists() ? snap.data() : {}),
      () => setStats(null)
    );
    return () => unsubscribe();
  }, [app.id]);

  const baseline = DOWNLOAD_BASELINE[app.id] || 0;
  const statsLoaded = stats !== null;
  const totalCount = statsLoaded
    ? baseline + (stats.android || 0) + (stats.windows || 0) + (stats.ios || 0)
    : null;

  function handlePlatformClick(platformKey) {
    try {
      logEvent("download_click", { app: app.id, platform: platformKey });
    } catch (err) {
      console.error("Analytics download_click gagal (diabaikan):", err);
    }
    bumpClickCount(app.id, platformKey);
  }

  return (
    <div
      id={app.id}
      className="scroll-mt-24 rounded-xl2 border border-paper-line bg-white p-6 flex flex-col"
    >
      <div className="flex items-start justify-between mb-1">
        <div className="flex items-center gap-3 min-w-0">
          {app.logo ? (
            <img
              src={app.logo}
              alt={`Logo ${app.name}`}
              className="w-10 h-10 rounded-xl object-cover shrink-0 border border-paper-line"
            />
          ) : (
            <span className="w-10 h-10 rounded-xl bg-paper-soft border border-paper-line shrink-0" />
          )}
          <h3 className="font-display font-bold text-lg text-ink truncate">
            {app.name}
            {app.nameSuffix && (
              <span className="font-script font-bold text-primary text-[1.12em] ml-1.5">
                {app.nameSuffix}
              </span>
            )}
          </h3>
        </div>
        <span
          className={`text-[0.65rem] font-semibold uppercase tracking-wide px-2.5 py-1 rounded-full whitespace-nowrap ${
            app.status === "active"
              ? "bg-primary text-white"
              : "bg-paper-soft text-ink-soft border border-paper-line"
          }`}
        >
          {app.statusLabel}
        </span>
      </div>
      <p className="text-sm text-ink-soft leading-relaxed mb-1">{app.tagline}</p>
      {app.status === "active" && (
        <p className="text-xs text-ink-faint mb-4 flex items-center gap-1.5">
          <span>
            {[app.version, app.size].filter(Boolean).join(" · ")}
          </span>
          {totalCount !== null && totalCount > 0 && (
            <>
              <span className="w-1 h-1 rounded-full bg-paper-line" />
              <span className="inline-flex items-center gap-1">
                <Icon name="download" className="w-3 h-3" />
                {totalCount.toLocaleString("en-US")} downloads
              </span>
            </>
          )}
        </p>
      )}

      {(() => {
        const entries = Object.entries(app.platforms);
        const primaryKey = detected && app.platforms[detected]?.available ? detected : null;

        const linkProps = (key, platform) => ({
          href: platform.url,
          onClick: () => handlePlatformClick(key),
          ...(platform.url.startsWith("/")
            ? { download: platform.filename || true }
            : { target: "_blank", rel: "noopener noreferrer" })
        });

        // Android punya APK + web app (PWA): opsi kedua lewat Chrome memakai link web app.
        const pwaOf = (key, platform) =>
          key === "android" && !platform.web
            ? platform.pwaUrl ?? app.platforms.windows?.url ?? null
            : null;

        return (
          <div className="mt-3">
            {primaryKey ? (
              <>
                <a
                  {...linkProps(primaryKey, app.platforms[primaryKey])}
                  className="flex items-center gap-3 rounded-xl bg-accent text-white px-4 py-3.5 shadow-pop hover:bg-accent-dark transition-colors"
                >
                  <Icon name={PLATFORM_ICON[primaryKey]} className="w-6 h-6 shrink-0" strokeWidth={1.6} />
                  <span className="flex-1 min-w-0">
                    <span className="block text-sm font-bold leading-tight">
                      {app.platforms[primaryKey].web ? "Install for Android" : PRIMARY_LABEL[primaryKey]}
                    </span>
                    <span className="block text-[0.7rem] text-white/80 mt-0.5">
                      Detected: {PLATFORM_NAME[primaryKey]} · {app.platforms[primaryKey].web ? "Via Chrome, as a web app" : PRIMARY_HINT[primaryKey]}
                    </span>
                  </span>
                  <Icon name="download" className="w-5 h-5 shrink-0" />
                </a>
                {pwaOf(primaryKey, app.platforms[primaryKey]) && (
                  <a
                    href={pwaOf(primaryKey, app.platforms[primaryKey])}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => handlePlatformClick("android")}
                    className="mt-2 flex items-center justify-center gap-2 rounded-xl border border-primary/30 bg-primary-soft py-2.5 text-sm font-semibold text-primary hover:bg-primary hover:text-white transition-colors"
                  >
                    <Icon name="globe" className="w-4 h-4" />
                    Or install via Chrome (no APK)
                  </a>
                )}
                <p className="mt-4 mb-2 text-[0.68rem] font-semibold uppercase tracking-wide text-ink-faint">
                  Other devices
                </p>
              </>
            ) : (
              <p className="mb-2 text-xs font-semibold text-ink-soft">
                {app.status === "active" ? "Choose your device to download:" : "Not available yet"}
              </p>
            )}

            <div className={`grid gap-2.5 ${primaryKey ? "grid-cols-2" : "grid-cols-3"}`}>
              {entries
                .filter(([key]) => key !== primaryKey)
                .map(([key, platform]) => {
                  const body = (
                    <>
                      <Icon name={PLATFORM_ICON[key]} className="w-5 h-5" strokeWidth={1.6} />
                      <span className="text-xs font-semibold">{platform.label}</span>
                      <span className="text-[0.65rem] text-ink-faint">
                        {platform.available ? (platform.web ? "Install web app" : SHORT_LABEL[key]) : "Coming soon"}
                      </span>
                    </>
                  );
                  const pwa = pwaOf(key, platform);
                  if (platform.available && pwa) {
                    return (
                      <div
                        key={key}
                        className="flex flex-col items-center rounded-lg border border-paper-line overflow-hidden"
                      >
                        <a
                          {...linkProps(key, platform)}
                          className="flex flex-col items-center gap-1 py-3 w-full hover:bg-primary-soft transition-colors"
                        >
                          {body}
                        </a>
                        <a
                          href={pwa}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => handlePlatformClick("android")}
                          className="w-full text-center text-[0.65rem] font-semibold text-primary border-t border-paper-line py-1.5 hover:bg-primary-soft"
                        >
                          or via Chrome
                        </a>
                      </div>
                    );
                  }
                  return platform.available ? (
                    <a
                      key={key}
                      {...linkProps(key, platform)}
                      className="flex flex-col items-center gap-1 rounded-lg border border-paper-line py-3 hover:border-primary hover:bg-primary-soft transition-colors"
                    >
                      {body}
                    </a>
                  ) : (
                    <span
                      key={key}
                      aria-disabled="true"
                      className="flex flex-col items-center gap-1 rounded-lg border border-dashed border-paper-line py-3 text-ink-faint cursor-not-allowed"
                    >
                      {body}
                    </span>
                  );
                })}
            </div>

            {app.status === "active" && (
              <a
                href="#install-guide"
                className="mt-3 flex items-center justify-center gap-2 text-sm font-semibold text-primary border border-primary/30 bg-primary-soft rounded-lg py-2.5 hover:bg-primary hover:text-white transition-colors"
              >
                <Icon name="exam" className="w-3.5 h-3.5" />
                Install Guide
              </a>
            )}
          </div>
        );
      })()}
    </div>
  );
}
