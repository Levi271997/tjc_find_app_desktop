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
                Welcome to the True Jesus Church
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-muted">
                The True Jesus Church was established by the Lord Jesus Christ
                through the Holy Spirit.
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
      </main>

      <SiteFooter />
    </>
  );
}
