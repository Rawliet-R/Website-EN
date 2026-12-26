import SocialButtons from "./SocialButtons";

export default function SocialSection() {
  return (
    <section className="border-b border-paper-line bg-paper-soft">
      <div className="container-edge section-pad">
        <div className="max-w-xl mb-8">
          <p className="eyebrow mb-3">Connect</p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight">
            Follow Rawliet & join the community
          </h2>
          <p className="mt-3 text-ink-soft">
            Lesson updates, announcements, and study chats with other learners.
          </p>
        </div>
        <SocialButtons />
      </div>
    </section>
  );
}
