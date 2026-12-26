import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DownloadCenterSection from "@/components/DownloadCenterSection";
import InstallGuide from "@/components/InstallGuide";
import Icon from "@/components/Icon";
import { ANDROID_PWA_STEPS, IOS_STEPS, WINDOWS_STEPS } from "@/config/installGuides";

export const metadata = {
  title: "Download Center - Rawliet.EN",
  description:
    "Download Rawliet apps for Android, Windows, and iOS, with step-by-step install guides."
};

export default function ApkPage() {
  return (
    <>
      <Header />
      <main>
        <section className="relative overflow-hidden border-b border-paper-line bg-primary-soft">
          <div
            className="absolute inset-0 bg-cover bg-right opacity-60 pointer-events-none"
            style={{ backgroundImage: "url(/brand/ornament-light-biru.jpeg)" }}
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-primary-soft via-primary-soft/85 to-transparent pointer-events-none"
            aria-hidden="true"
          />
          <div className="container-edge section-pad pb-10 relative">
            <p className="eyebrow mb-3">Download Center</p>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-ink tracking-tight max-w-xl">
              Download Rawliet apps
            </h1>
            <p className="mt-3 text-ink-soft max-w-md">
              The red button is the download that matches your device (detected automatically). Other devices are listed below it.
            </p>
          </div>
        </section>

        <DownloadCenterSection showHeading={false} />

        <section id="install-guide" className="bg-paper-soft scroll-mt-16">
          <div className="container-edge section-pad">
            <div className="max-w-xl mb-10">
              <p className="eyebrow mb-3">Guide</p>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-ink tracking-tight">
                How to install
              </h2>
              <p className="mt-3 text-ink-soft">
                Follow the steps for your device.
              </p>
            </div>

            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
              <InstallGuide
                title="Install on Android"
                subtitle="Via Chrome, no APK needed"
                steps={ANDROID_PWA_STEPS}
                accentIcon={<Icon name="globe" className="w-5 h-5 text-primary" />}
              />
              <InstallGuide
                title="Install on Windows"
                subtitle="As a web app (PWA)"
                steps={WINDOWS_STEPS}
                accentIcon={<Icon name="windows" className="w-5 h-5 text-primary" />}
              />
              <InstallGuide
                title="Install on iPhone / iPad"
                subtitle="Via Safari, as a web app"
                steps={IOS_STEPS}
                accentIcon={<Icon name="apple" className="w-5 h-5 text-primary" />}
              />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
