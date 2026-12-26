import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FeatureHighlights from "@/components/FeatureHighlights";
import StatsBand from "@/components/StatsBand";
import SocialSection from "@/components/SocialSection";
import ProjectsSection from "@/components/ProjectsSection";
import MNNFeaturesSection from "@/components/MNNFeaturesSection";
import FaqSection from "@/components/FaqSection";
import Footer from "@/components/Footer";
import Icon from "@/components/Icon";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <FeatureHighlights />
        <StatsBand />
        <ProjectsSection />
        <MNNFeaturesSection />
        <FaqSection />
        <SocialSection />

        <section className="border-b border-paper-line bg-primary">
          <div className="container-edge section-pad text-center">
            <p className="eyebrow !text-white/80 mb-3">Download Hub</p>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight mb-3">
              Ready to start learning?
            </h2>
            <p className="text-white/70 max-w-md mx-auto mb-7">
              Install MNN Learning on Android, Windows, or iOS and start studying today.
            </p>
            <Link href="/apk" className="btn-primary !bg-white !text-accent hover:!bg-white/90 inline-flex">
              <Icon name="download" className="w-4 h-4" />
              Open the Download Center
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
