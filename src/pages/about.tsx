import type { ReactNode } from "react";
import { ExternalLink } from "../components/external-link";
import { LinkCard } from "../components/link-card";
import { PageHeading, SectionHeading } from "../components/page-heading";
import { PageMeta } from "../components/page-meta";
import { TEXT_LINK_CLASS_NAME, TextLink } from "../components/text-link";

const NEWSLETTER_SIGNUP_URL = "https://www.devas.life/#/portal/signup";

const BIO: ReadonlyArray<{ id: string; when: string; what: ReactNode }> = [
  { id: "born", when: "1984", what: "Born in Osaka (大阪), Japan." },
  {
    id: "masters",
    when: "2010",
    what: "Completed the Master's Program in the Graduate School of Information Science at Nara Institute of Science and Technology (奈良先端科学技術大学院大学情報科学研究科修士課程)",
  },
  { id: "yahoo", when: "2010", what: "Worked at Yahoo! Japan (ヤフー株式会社入社)" },
  { id: "freelance", when: "2012 to 2017", what: "Worked as a freelancer" },
  {
    id: "inkdrop",
    when: "2017 to present",
    what: (
      <>
        Making a living from <TextLink href="/works/inkdrop">Inkdrop</TextLink>
      </>
    ),
  },
  {
    id: "youtube-100k",
    when: "April 2022",
    what: (
      <>
        Reached 100k subscribers on{" "}
        <TextLink href="https://www.youtube.com/devaslife">YouTube</TextLink>
      </>
    ),
  },
  {
    id: "youtube-200k",
    when: "May 2024",
    what: (
      <>
        Reached 200k subscribers on{" "}
        <TextLink href="https://www.youtube.com/devaslife">YouTube</TextLink>
      </>
    ),
  },
];

const PROFILES: ReadonlyArray<{ service: string; handle: string; href: string }> = [
  { service: "GitHub", handle: "@craftzdog", href: "https://github.com/craftzdog" },
  { service: "X", handle: "@inkdrop_app (English)", href: "https://x.com/inkdrop_app" },
  { service: "X", handle: "@craftzdog (日本語)", href: "https://x.com/craftzdog" },
  { service: "Instagram", handle: "@craftzdog", href: "https://instagram.com/craftzdog" },
];

const Profile = () => (
  <section className="flex flex-col-reverse gap-6 sm:flex-row sm:items-center">
    <div className="flex-1">
      <p className="mb-3 text-stone-300">{"Hello, I'm an indie app developer based in Japan!"}</p>
      <PageHeading>Takuya Matsuyama</PageHeading>
      <p className="mt-2 text-stone-300">Digital Craftsman ( Artist / Developer / Designer )</p>
    </div>
    <img
      src="/images/takuya.webp"
      alt="Profile image"
      width={120}
      height={120}
      className="size-28 rounded-full border-4 border-night-sky object-cover sm:size-32"
    />
  </section>
);

const Work = () => (
  <section>
    <SectionHeading>Work</SectionHeading>
    <p className="leading-relaxed text-stone-200">
      Takuya is a freelance full-stack developer based in Osaka with a passion for building digital
      services/stuff he wants. He has a knack for all things related to launching products, from
      planning and designing all the way to solving real-life problems with code. When not online,
      he loves hanging out with his camera. Currently, he makes a living from his own product called{" "}
      <TextLink href="/works/inkdrop">Inkdrop</TextLink>. He publishes content to market his
      products, and his YouTube channel &quot;
      <TextLink href="https://www.youtube.com/devaslife">Dev as Life</TextLink>&quot; has more than
      200k subscribers.
    </p>
    <p className="mt-4">
      <TextLink href="/works">My portfolio →</TextLink>
    </p>
  </section>
);

const Bio = () => (
  <section>
    <SectionHeading>Bio</SectionHeading>
    <dl className="space-y-2 leading-relaxed">
      {BIO.map((entry) => (
        <div key={entry.id} className="sm:flex sm:gap-4">
          <dt className="shrink-0 font-bold text-stone-50 sm:w-36">{entry.when}</dt>
          <dd className="text-stone-200">{entry.what}</dd>
        </div>
      ))}
    </dl>
  </section>
);

const Loves = () => (
  <section>
    <SectionHeading>I ♥</SectionHeading>
    <p className="leading-relaxed text-stone-200">
      Art, Music, <TextLink href="https://illust.odoruinu.net/">Drawing</TextLink>, Playing Drums,{" "}
      <TextLink href="https://500px.com/p/craftzdog">Photography</TextLink>, Leica, Machine Learning
    </p>
  </section>
);

const OnTheWeb = () => (
  <section>
    <SectionHeading>On the web</SectionHeading>
    <ul className="mb-6 space-y-1">
      {PROFILES.map((profile) => (
        <li key={profile.href}>
          <span className="inline-block w-28 font-pixel text-base text-stone-400">
            {profile.service}
          </span>
          <ExternalLink href={profile.href} className={TEXT_LINK_CLASS_NAME}>
            {profile.handle}
          </ExternalLink>
        </li>
      ))}
    </ul>
    <div className="grid gap-4 sm:grid-cols-2">
      <LinkCard
        href="https://www.youtube.com/devaslife"
        title="Dev as Life"
        image="/images/links/devaslife.webp"
      >
        My YouTube channel (&gt;200k subs)
      </LinkCard>
      <LinkCard
        href="https://www.inkdrop.app/?utm_source=craftz.dog&utm_medium=referral&utm_content=about"
        title="Inkdrop"
        image="/images/works/inkdrop_eyecatch.webp"
      >
        A Markdown note app for developers and their AI agents
      </LinkCard>
    </div>
  </section>
);

const Newsletter = () => (
  <section>
    <SectionHeading>Newsletter</SectionHeading>
    <p className="mb-4 leading-relaxed text-stone-200">
      Join me on a behind-the-scenes coding journey. Weekly updates on projects, tutorials, and
      videos
    </p>
    <ExternalLink
      href={NEWSLETTER_SIGNUP_URL}
      className="inline-block bg-campfire px-4 py-2 font-pixel text-lg text-night-sky outline-none hover:bg-amber-200 focus-visible:ring-2 focus-visible:ring-campfire focus-visible:ring-offset-2 focus-visible:ring-offset-night-sky"
    >
      Sign up my newsletter here
    </ExternalLink>
  </section>
);

export default async function AboutPage() {
  return (
    <>
      <PageMeta
        title="About Takuya Matsuyama"
        description="Hello, I'm an indie app developer based in Japan!"
      />
      <Profile />
      <Work />
      <Bio />
      <Loves />
      <OnTheWeb />
      <Newsletter />
    </>
  );
}

export const getConfig = async () => {
  return {
    render: "static",
  } as const;
};
