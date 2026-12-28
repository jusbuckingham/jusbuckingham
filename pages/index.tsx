import type { NextPage } from 'next';
import Head from 'next/head';
import Image from 'next/image';

const SITE_URL = 'https://jusbuckingham.com/';
const CONTACT_EMAIL = 'jus.buckingham@gmail.com';
const PORTRAIT = '/images/grama-and-jus.jpeg';
const PORTRAIT_URL = new URL(PORTRAIT, SITE_URL).href;
const LEGATEPRO = 'https://legatepro.com/';
const JKB21 = 'https://jkb21.com/';
const SOCIAL_IMAGE = new URL('/images/jus-buckingham-social.jpg', SITE_URL).href;
const SOCIAL_ALT = 'Jus Buckingham with his grandmother in Detroit. Founder, engineer, creative.';
const GITHUB_PROFILE = 'https://github.com/jusbuckingham';
const NAME = 'Jus Buckingham';
const TITLE = `${NAME} | Founder, Software Engineer & Creative Producer`;
const DESCRIPTION = `${NAME} is a founder, software engineer, and creative producer. His work spans systems architecture, entrepreneurship, legal technology, and live performance.`;
const LINK = 'underline decoration-1 underline-offset-4 hover:decoration-2';
const LABEL = 'text-sm font-semibold uppercase tracking-widest';

const ventures = [
  {
    id: 'legatepro',
    name: 'LegatePro',
    role: 'Founder',
    description: 'An AI-powered probate and estate administration platform that helps executors and estate professionals organize records, collaborate, and manage the financial work of settling an estate.',
    url: LEGATEPRO,
  },
  {
    id: 'jkb21',
    name: 'JKB21',
    role: 'Founder & Technology Consultant',
    description: 'An independent consultancy that builds custom software for legal and entertainment professionals, including internal tools, workflow automation, and systems integrations.',
    url: JKB21,
  },
];

const favorites = [
  {
    category: 'Books',
    items: [
      { name: 'Atlas Shrugged', url: 'https://en.wikipedia.org/wiki/Atlas_Shrugged' },
      { name: 'Siddhartha', url: 'https://en.wikipedia.org/wiki/Siddhartha_(novel)' },
      { name: 'Post Office', url: 'https://en.wikipedia.org/wiki/Post_Office_(novel)' },
    ],
  },
  {
    category: 'Movies',
    items: [
      { name: 'On the Waterfront', url: 'https://en.wikipedia.org/wiki/On_the_Waterfront' },
      { name: 'Sunset Blvd.', url: 'https://en.wikipedia.org/wiki/Sunset_Boulevard_(film)' },
      { name: 'Days of Heaven', url: 'https://en.wikipedia.org/wiki/Days_of_Heaven' },
    ],
  },
  {
    category: 'Albums',
    items: [
      { name: 'Voodoo', url: 'https://en.wikipedia.org/wiki/Voodoo_(D%27Angelo_album)' },
      { name: 'Aja', url: 'https://en.wikipedia.org/wiki/Aja_(album)' },
      { name: 'Pieces of a Man', url: 'https://en.wikipedia.org/wiki/Pieces_of_a_Man' },
    ],
  },
];

const Home: NextPage = () => (
  <div className="min-h-screen bg-[#f8f5ef] text-[#231b19] antialiased [&_a:focus-visible]:outline [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-4">
    <Head>
      <title>{TITLE}</title>
      <meta name="description" content={DESCRIPTION} key="description" />
      <meta property="og:title" content={TITLE} key="og:title" />
      <meta property="og:description" content={DESCRIPTION} key="og:description" />
      <meta property="og:image" content={SOCIAL_IMAGE} key="og:image" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={SOCIAL_ALT} key="og:image:alt" />
      <meta name="twitter:title" content={TITLE} key="twitter:title" />
      <meta name="twitter:description" content={DESCRIPTION} key="twitter:description" />
      <meta name="twitter:image" content={SOCIAL_IMAGE} key="twitter:image" />
      <meta name="twitter:image:alt" content={SOCIAL_ALT} key="twitter:image:alt" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'ProfilePage',
          '@id': `${SITE_URL}#profile`,
          url: SITE_URL,
          mainEntity: {
            '@type': 'Person',
            '@id': `${SITE_URL}#person`,
            name: NAME,
            alternateName: 'Jus K. Buckingham',
            url: SITE_URL,
            description: DESCRIPTION,
            email: `mailto:${CONTACT_EMAIL}`,
            jobTitle: ['Founder', 'Software Engineer', 'Creative Producer'],
            image: PORTRAIT_URL,
            sameAs: [GITHUB_PROFILE],
            worksFor: ventures.map(({ name, url }) => ({ '@type': 'Organization', name, url })),
          },
        }).replace(/</g, '\\u003c'),
      }} />
    </Head>

    <a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:p-3">
      Skip to content
    </a>
    <header className="border-b border-[#d6ccc2]">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-4 px-6 py-5 sm:px-10">
        <span className="font-serif text-xl font-bold">{NAME}</span>
        <nav aria-label="Primary" className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium sm:gap-x-8">
          <a className="hover:underline" href="#about">About</a>
          <a className="hover:underline" href="#work">Ventures</a>
          <a className="hover:underline" href="#creative">Creative</a>
          <a className="hover:underline" href="#favs">Favorites</a>
          <a className="hover:underline" href="#contact">Contact</a>
        </nav>
      </div>
    </header>

    <main id="content" tabIndex={-1} className="mx-auto max-w-7xl px-6 sm:px-10">
      <section aria-labelledby="intro" className="grid gap-9 py-12 md:grid-cols-[1.35fr_1fr] md:items-center md:gap-12 md:py-20">
        <div>
          <h1 id="intro" className="font-serif text-[clamp(3.125rem,8vw,7.75rem)] leading-[0.94] tracking-tight text-[#541a2c]">
            {NAME}
          </h1>
          <p className="mt-4 font-serif text-2xl italic text-[#762039]">Founder. Engineer. Creative.</p>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-[#53453f] sm:text-xl">
            I build software and businesses, and I make creative work. My interests range from systems architecture and legal technology to production and live performance.
          </p>
          <a className="mt-7 inline-flex rounded-sm bg-[#762039] px-5 py-3 font-semibold text-white hover:bg-[#57162a]" href="#work">
            Explore my ventures
          </a>
        </div>
        <div className="mx-auto w-full max-w-md border border-[#d6ccc2] bg-[#eee7df] p-2 md:mr-0">
          <Image
            src={PORTRAIT}
            alt="Jus with his grandmother in Detroit"
            width={500}
            height={500}
            sizes="(min-width: 1200px) 430px, (min-width: 768px) 41vw, (min-width: 500px) 430px, 90vw"
            priority
            className="h-auto w-full"
          />
        </div>
      </section>

      <section id="about" aria-labelledby="about-heading" className="grid gap-5 border-t border-[#d6ccc2] py-10 md:grid-cols-3 md:gap-10 md:py-14">
        <h2 id="about-heading" className="font-serif text-4xl tracking-tight sm:text-5xl">About Jus</h2>
        <div id="interests" className="max-w-2xl space-y-4 text-lg leading-relaxed text-[#53453f] md:col-span-2">
          <p>Jus&#39; work draws on more than a decade of software engineering across technology, media and streaming, fintech, and e-commerce. He builds full-stack products and designs the systems behind them, from data models and integrations to AI-powered applications.</p>
          <p>As a founder, he takes products from idea to implementation and makes the technical decisions that shape how they grow. His background in creative production and live performance informs how he thinks about design, storytelling, and the people who use what he builds.</p>
        </div>
      </section>

      <section id="work" aria-labelledby="work-heading" className="rounded-sm bg-[#541a2c] p-7 text-[#fffaf5] sm:p-10 lg:p-14">
        <h2 id="work-heading" className="font-serif text-5xl tracking-tight sm:text-6xl">Ventures</h2>
        <div className="mt-8 divide-y divide-[#a87185]">
          {ventures.map(({ id, name, role, description, url }) => (
            <article id={id} key={id} className="grid gap-3 py-6 last:pb-0 md:grid-cols-[1fr_1.5fr] md:gap-10">
              <div>
                <h3 className="font-serif text-3xl tracking-tight sm:text-4xl">{name}</h3>
                <p className="mt-2 text-sm font-semibold text-[#f5dde5]">{role}</p>
              </div>
              <div>
                <p className="max-w-xl leading-relaxed">{description}</p>
                <a className={`mt-3 inline-block font-semibold ${LINK}`} href={url}>Explore {name}</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="creative" aria-labelledby="creative-heading" className="mt-12 grid gap-5 border-b border-[#d6ccc2] pb-10 md:mt-16 md:grid-cols-3 md:gap-10 md:pb-14">
        <div>
          <p className={`${LABEL} mb-2 text-[#762039]`}>Renaissance Man</p>
          <h2 id="creative-heading" className="font-serif text-4xl tracking-tight sm:text-5xl">Creative life</h2>
        </div>
        <p className="max-w-2xl text-lg leading-relaxed text-[#53453f] md:col-span-2">
          Creative production and live performance have been part of Jus&#39; life alongside software. Film, music, and design continue to shape how he thinks about pace, attention, and how a story lands.
        </p>
      </section>

      <section id="favs" aria-labelledby="favorites-heading" className="py-12 md:py-16">
        <h2 id="favorites-heading" className="font-serif text-4xl tracking-tight sm:text-5xl">Favorite books, films, and albums</h2>
        <div className="mt-8 grid gap-7 sm:grid-cols-3">
          {favorites.map(({ category, items }) => (
            <div key={category} className="border-t border-[#d6ccc2] pt-4">
              <h3 className={`${LABEL} text-[#8a263d]`}>{category}</h3>
              <ul className="mt-4 space-y-3">
                {items.map(({ name, url }) => (
                  <li key={name}><a className={LINK} href={url}>{name}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </main>

    <footer id="contact" className="bg-[#231b19] text-[#fffaf5]">
      <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-8 px-6 py-10 sm:px-10">
        <div className="min-w-0">
          <h2 className="font-serif text-3xl">Get in touch</h2>
          <p className="mt-3 max-w-lg text-[#e0d2c9]">For media, speaking, creative collaborations, or general professional inquiries, email Jus.</p>
          <a className={`mt-3 inline-block break-all ${LINK}`} href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </div>
        <div className="space-y-3 text-sm text-[#e0d2c9]">
          <a className={LINK} href={GITHUB_PROFILE}>GitHub profile</a>
          <nav id="consulting" aria-label="Work with my ventures" className="flex flex-wrap gap-x-4 gap-y-2">
            <a className={LINK} href={JKB21}>Legal technology consulting</a>
            <a className={LINK} href={LEGATEPRO}>Estate administration software</a>
          </nav>
          <p>&copy; {new Date().getFullYear()} {NAME}</p>
        </div>
      </div>
      <p className="mx-auto max-w-7xl border-t border-[#4f403b] px-6 py-4 text-center text-sm text-[#e0d2c9] sm:px-10">
        Colossians 3:23
      </p>
    </footer>
  </div>
);

export default Home;
