import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Icon from "@/components/Icon";
import { SOCIALS, whatsappLink } from "@/config/socials";

export const metadata = {
  title: "Support - Rawliet.EN",
  description:
    "Need help with MNN Learning? Contact the Rawliet.EN team by email or WhatsApp."
};

const APPS_SUPPORTED = ["MNN Learning"];

export default function SupportPage() {
  return (
    <>
      <Header />
      <main>
        <section className="border-b border-paper-line bg-primary-soft">
          <div className="container-edge section-pad pb-10">
            <p className="eyebrow mb-3">Support</p>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-ink tracking-tight max-w-xl">
              Need help?
            </h1>
            <p className="mt-3 text-ink-soft max-w-md">
              The Rawliet.EN team is here to help with:{" "}
              {APPS_SUPPORTED.join(", ")}.
            </p>
          </div>
        </section>

        <section className="bg-white">
          <div className="container-edge section-pad">
            <div className="grid md:grid-cols-2 gap-6 max-w-3xl">
              <div className="rounded-xl2 border border-paper-line bg-white shadow-card p-6 sm:p-7 flex flex-col gap-4">
                <div className="w-11 h-11 rounded-full bg-primary-soft flex items-center justify-center">
                  <Icon name="mail" className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-ink-faint mb-1">
                    Email
                  </p>
                  <p className="text-ink font-semibold break-all">
                    rawliet.dev@gmail.com
                  </p>
                </div>
                <p className="text-sm text-ink-soft">
                  For general questions, bug reports, requests to access, correct, or delete your data, and payment issues.
                </p>
                <a
                  href="mailto:rawliet.dev@gmail.com"
                  className="btn-primary mt-auto"
                >
                  <Icon name="mail" className="w-4 h-4" />
                  Send Email
                </a>
              </div>

              <div className="rounded-xl2 border border-paper-line bg-white shadow-card p-6 sm:p-7 flex flex-col gap-4">
                <div className="w-11 h-11 rounded-full bg-accent-soft flex items-center justify-center">
                  <Icon name="whatsapp" className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-ink-faint mb-1">
                    WhatsApp (Official Contact)
                  </p>
                  <p className="text-ink font-semibold">+62 856-0138-1064</p>
                </div>
                <p className="text-sm text-ink-soft">
                  For quick support. Replies may take a little longer outside Indonesian business hours.
                </p>
                <a
                  href={whatsappLink(
                    "Hello Rawliet.EN, I need help with the app..."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-accent mt-auto"
                >
                  <Icon name="whatsapp" className="w-4 h-4" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            <div className="mt-10 max-w-3xl rounded-xl2 border border-paper-line bg-paper-soft p-6 sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-wide text-ink-faint mb-3">
                Developer
              </p>
              <p className="text-ink font-semibold mb-1">Rawliet.EN</p>
              <p className="text-sm text-ink-soft leading-relaxed">
                Independent developer based in Indonesia, building the apps in the Rawliet.EN ecosystem:{" "}
                {APPS_SUPPORTED.join(", ")}.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={SOCIALS.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary text-sm py-2.5 px-4"
                >
                  <Icon name="instagram" className="w-4 h-4" />
                  Instagram
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
