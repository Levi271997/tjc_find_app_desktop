import Image, { type StaticImageData } from "next/image";
import { SiteFooter } from "@/components/site-footer";
import { type HeroSlide, HeroSlider } from "@/components/hero-slider";
import { SiteHeader } from "@/components/site-header";
import baptismImage from "../../public/beliefs/baptism.jpg";
import beliefBibleImage from "../../public/beliefs/bible.jpg";
import footwashingImage from "../../public/beliefs/footwashing.jpg";
import holySpiritImage from "../../public/beliefs/holy-spirit.jpg";
import sabbathImage from "../../public/beliefs/sabbath.jpg";
import salvationImage from "../../public/beliefs/salvation.jpg";
import trueGodImage from "../../public/beliefs/true-god.jpg";
import bibleImage from "../../public/hero/bible.jpg";
import boatImage from "../../public/hero/boat.jpg";
import communityImage from "../../public/hero/community.jpg";
import lightImage from "../../public/hero/light.jpg";
import liveStreamImage from "../../public/hero/live-stream.jpg";
import appLaptopImage from "../../public/app/laptop.jpg";
import appPhoneImage from "../../public/app/phone.jpg";
import storyExperienceImage from "../../public/stories/experience-god.jpg";
import storyGodBroughtImage from "../../public/stories/god-brought-me.jpg";
import storyStepByStepImage from "../../public/stories/step-by-step.jpg";
import { VideoPreview } from "@/components/video-preview";

// Testimony videos from tjc.org's "Our Stories" (YouTube thumbnails).
const stories = [
  {
    title: "God Brought Me to the True Jesus Church",
    youtubeId: "56rklXnhHeU",
    thumbnail: storyGodBroughtImage,
  },
  {
    title: "God Led Me Step by Step",
    youtubeId: "-qfH99MSKx0",
    thumbnail: storyStepByStepImage,
  },
  {
    title: "Yearning to Personally Experience God",
    youtubeId: "8_V8ZhSYDD8",
    thumbnail: storyExperienceImage,
  },
];

type Belief = {
  label: string;
  text: string;
  href: string;
  image: StaticImageData;
  imageAlt: string;
};

// Links point to tjc.org for now. Photos are from Unsplash (free Unsplash
// License): clouds by Pawel Czerwinski, Bible by Simon Ray, cross and bench by
// Aaron Burden, light by Liana S, baptism painting via Europeana, footwashing
// by Thays Orrico.
const BELIEFS_URL = "https://tjc.org/intro-to-basic-beliefs/";

const beliefs: Belief[] = [
  {
    label: "One True God",
    text: "No one has ever seen God, yet He has made Himself known. Jesus Christ is the one true God, who came in the flesh, died for our sins and rose again.",
    href: `${BELIEFS_URL}#true-god`,
    image: trueGodImage,
    imageAlt: "Sun rays breaking through the clouds",
  },
  {
    label: "Bible",
    text: "The Bible is the most widely read book of all time. It is inspired by God, trustworthy, and the only basis for Christian faith and living.",
    href: `${BELIEFS_URL}#bible`,
    image: beliefBibleImage,
    imageAlt: "An open Bible resting on rocks with mountains behind",
  },
  {
    label: "Salvation",
    text: "Everyone needs salvation, and only Jesus can save. Salvation is a gift of God's grace, received through faith in the Lord Jesus.",
    href: `${BELIEFS_URL}#salvation`,
    image: salvationImage,
    imageAlt: "A cross silhouetted against an orange sky",
  },
  {
    label: "Holy Spirit",
    text: "God has promised the Holy Spirit to all who believe. Receiving the Holy Spirit is the guarantee of our inheritance in the kingdom of heaven.",
    href: `${BELIEFS_URL}#holy-spirit`,
    image: holySpiritImage,
    imageAlt: "A hand reaching towards bright sunlight",
  },
  {
    label: "Baptism",
    text: "Water baptism is a sacrament for the forgiveness of sins and new life in Christ. It is done by full immersion in living water, in the name of the Lord Jesus.",
    href: `${BELIEFS_URL}#baptism`,
    image: baptismImage,
    imageAlt: "A minister baptizing a young person in a river",
  },
  {
    label: "Sabbath",
    text: "The Sabbath, the seventh day (Saturday), is a holy day blessed by God. We keep it to worship Him, rest from our work and remember His grace.",
    href: `${BELIEFS_URL}#sabbath`,
    image: sabbathImage,
    imageAlt: "A wooden bench in a quiet field",
  },
  {
    label: "Footwashing",
    text: "The Lord Jesus washed His disciples' feet and told us to do the same. This sacrament is needed for salvation and teaches us love, humility and service.",
    href: `${BELIEFS_URL}#footwashing`,
    image: footwashingImage,
    imageAlt: "Water poured over a person's foot into a basin",
  },
];

// What people can do in the app. Each icon is a 24x24 outline drawing.
const appFeatures = [
  {
    title: "Read or watch the Scriptures",
    text: "Read the Bible in the KJV, NIV or NASB, or watch video teachings on God's word.",
    icon: (
      <path d="M12 6.5C10.5 5.3 8.3 4.5 5.5 4.5H3v14h2.5c2.8 0 5 .8 6.5 2 1.5-1.2 3.7-2 6.5-2H21v-14h-2.5c-2.8 0-5 .8-6.5 2zm0 0v14" />
    ),
  },
  {
    title: "Hear testimonies",
    text: "Listen to how God has worked in the lives of believers around the world.",
    icon: <path d="M4 5h16v11H9l-5 4V5zm4 4.5h8m-8 3h5" />,
  },
  {
    title: "Connect with other believers",
    text: "Share fellowship, encouragement and prayer with brothers and sisters in Christ.",
    icon: (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
        <circle cx="17" cy="9" r="2.5" />
        <path d="M17 14c2.4 0 4 2.2 4 5" />
      </>
    ),
  },
  {
    title: "Connect with truth seekers",
    text: "Meet others who are searching for the truth and explore the Bible together.",
    icon: (
      <>
        <circle cx="11" cy="11" r="6" />
        <path d="M20 20l-4.5-4.5" />
      </>
    ),
  },
  {
    title: "Find ordained ministers near you",
    text: "Reach ordained ministers in your area to ask questions, study the Bible or arrange baptism.",
    icon: (
      <>
        <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
  },
];

const features = [
  {
    title: "Watch Live Stream",
    text: "Join our livestream worship services from wherever you are.",
  },
  {
    title: "Meet Jesus",
    text: "Learn what made Jesus so impactful and whether what He taught is true.",
  },
  {
    title: "Our Stories",
    text: "Hear testimonies of how God has worked in the lives of believers.",
  },
];

// Photos are from Unsplash (free Unsplash License): boat by Hongjin Wang,
// Bible by Christopher Stites, camera by Rob Pinney, clouds by Daniel Páscoa,
// silhouettes by Annie Williams.
const heroSlides: HeroSlide[] = [
  {
    title: "Is Jesus in Your Boat?",
    text: "We buy insurance to protect ourselves. With Jesus as Lord, we are insured against life's sudden storms.",
    image: boatImage,
    imageAlt: "A small boat alone on calm open water",
    actions: [
      { label: "Learn More", href: "#" },
      { label: "Find a Church", href: "#" },
      { label: "Get in Touch", href: "#" },
    ],
  },
  {
    title: "Read the Holy Bible",
    text: "Read the Scriptures online in the King James Version, NIV or NASB.",
    image: bibleImage,
    imageAlt: "An open Bible in warm sunlight",
    actions: [{ label: "Open the Bible", href: "/bible" }],
  },
  {
    title: "Watch Live Stream",
    text: "Join our livestream worship services from wherever you are.",
    image: liveStreamImage,
    imageAlt: "A video camera monitor set up to film",
    actions: [{ label: "Watch Now", href: "#" }],
  },
  {
    title: "Meet Jesus",
    text: "Learn what made Jesus so impactful and whether what He taught is true.",
    image: lightImage,
    imageAlt: "Sunlight breaking through clouds",
    actions: [{ label: "Learn More", href: "#" }],
  },
  {
    title: "Our Stories",
    text: "Hear testimonies of how God has worked in the lives of believers.",
    image: communityImage,
    imageAlt: "Friends watching the sunrise together, seen from behind",
    actions: [{ label: "Read Stories", href: "#" }],
  },
];

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main className="flex-1">
        <HeroSlider slides={heroSlides} />

        <section className="mx-auto max-w-6xl px-4 py-16">
          <div className="grid gap-6 md:grid-cols-3">
            {features.map((f) => (
              <div key={f.title} className="rounded-lg border border-line p-6">
                <h2 className="font-heading text-xl font-bold text-brand">
                  {f.title}
                </h2>
                <p className="mt-3 text-muted">{f.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-brand-light">
          <div className="mx-auto max-w-6xl px-4 py-16">
            <div className="text-center">
              <h2 className="font-heading text-3xl font-bold">
                Welcome to the True Jesus Church in the Philippines
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-muted">
                The True Jesus Church was established by the Lord Jesus Christ
                through the Holy Spirit. In the Philippines, we gather to
                worship, study the Bible and share the gospel.
              </p>
            </div>
            <ul className="mt-12 space-y-12 md:space-y-16">
              {beliefs.map((b, i) => (
                <li
                  key={b.label}
                  className="grid items-center gap-6 md:grid-cols-2 md:gap-12"
                >
                  <div
                    className={`relative aspect-[3/2] overflow-hidden rounded-lg shadow-sm ${
                      i % 2 === 1 ? "md:order-2" : ""
                    }`}
                  >
                    <Image
                      src={b.image}
                      alt={b.imageAlt}
                      fill
                      sizes="(min-width: 1152px) 552px, (min-width: 768px) 50vw, 100vw"
                      placeholder="blur"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-heading text-2xl font-bold text-brand">
                      {b.label}
                    </h3>
                    <p className="mt-3 text-muted">{b.text}</p>
                    <a
                      href={b.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-block rounded-full bg-white px-5 py-2 text-sm font-semibold text-brand shadow-sm hover:bg-brand hover:text-white"
                    >
                      Learn more
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section>
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-brand">
                The TJC Philippines App
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold">
                Grow in faith, wherever you are
              </h2>
              <p className="mt-4 text-muted">
                Everything you need is in one app, on your phone or your
                computer.
              </p>
              <ul className="mt-8 space-y-6">
                {appFeatures.map((f) => (
                  <li key={f.title} className="flex gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-light text-brand">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="size-6"
                        aria-hidden="true"
                      >
                        {f.icon}
                      </svg>
                    </span>
                    <div>
                      <h3 className="font-heading text-lg font-bold">
                        {f.title}
                      </h3>
                      <p className="mt-1 text-muted">{f.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Laptop and phone frames drawn in CSS around real app screenshots. */}
            <div className="relative mx-auto w-full max-w-xl pb-8">
              <div className="w-[88%]">
                <div className="rounded-t-xl bg-navy p-2 pb-3 shadow-lg">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-sm bg-white">
                    <Image
                      src={appLaptopImage}
                      alt="The Bible reader in the TJC Philippines app, open at John 3"
                      fill
                      sizes="(min-width: 1024px) 500px, 85vw"
                      placeholder="blur"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
                <div className="relative -mx-[6%] h-3.5 rounded-b-xl bg-linear-to-b from-gray-300 to-gray-400 shadow-md">
                  <div className="mx-auto h-1.5 w-1/6 rounded-b-md bg-gray-400" />
                </div>
              </div>
              <div className="absolute right-0 bottom-0 w-[30%] rounded-[1.75rem] bg-navy p-1.5 shadow-2xl">
                <div className="relative aspect-[390/844] overflow-hidden rounded-[1.4rem] bg-white">
                  <Image
                    src={appPhoneImage}
                    alt="The TJC Philippines app home screen on a phone"
                    fill
                    sizes="(min-width: 1024px) 170px, 30vw"
                    placeholder="blur"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-brand-light">
          <div className="mx-auto max-w-6xl px-4 py-16">
            <div className="text-center">
              <h2 className="font-heading text-3xl font-bold">Our Stories</h2>
              <p className="mx-auto mt-4 max-w-2xl text-muted">
                Hear how God has worked in the lives of believers.
              </p>
            </div>
            <ul className="mt-10 grid gap-8 md:grid-cols-3">
              {stories.map((s) => (
                <li key={s.youtubeId}>
                  <VideoPreview
                    youtubeId={s.youtubeId}
                    title={s.title}
                    thumbnail={s.thumbnail}
                  />
                  <h3 className="mt-4 font-heading text-lg font-bold">
                    {s.title}
                  </h3>
                </li>
              ))}
            </ul>
            <div className="mt-10 text-center">
              <a
                href="https://tjc.org/our-stories/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-md bg-brand px-8 py-3 font-semibold text-white hover:bg-brand-dark"
              >
                Watch More Stories
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
