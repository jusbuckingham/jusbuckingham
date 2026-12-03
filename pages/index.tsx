import type { NextPage } from 'next';
import Head from 'next/head';
import Image from 'next/image';

const SITE_URL = 'https://jusbuckingham.com/';
const CONTACT_EMAIL = 'jus.buckingham@gmail.com';
const PORTRAIT = '/images/grama-and-jus.jpeg';
const PORTRAIT_URL = new URL(PORTRAIT, SITE_URL).href;
const LEGATEPRO = 'https://legatepro.com/';
const INTERVIEW = 'https://podcasts.apple.com/us/podcast/jus-buckingham-keep-the-faith/id1527013923?i=1000508511584';
const GITHUB_PROFILE = 'https://github.com/jusbuckingham';
const NAME = 'Jus Buckingham';
const TITLE = `${NAME} | Software Engineer & LegatePro Founder`;
const LEGATEPRO_NAME = 'LegatePro';
const DESCRIPTION = `${NAME} is a software engineer, entrepreneur, and creative producer. He founded ${LEGATEPRO_NAME}, probate software for executors.`;
const LINK = 'underline decoration-1 underline-offset-4 hover:decoration-2';
const LABEL = 'text-sm font-semibold uppercase tracking-widest';

const favorites = [
  {
    category: 'Books',
    items: [
      { name: 'The Fountainhead', url: 'https://en.wikipedia.org/wiki/The_Fountainhead' },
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
      <meta property="og:image" content={PORTRAIT_URL} key="og:image" />
      <meta property="og:image:alt" content="Jus with his grandmother in Detroit" key="og:image:alt" />
      <meta name="twitter:title" content={TITLE} key="twitter:title" />
      <meta name="twitter:description" content={DESCRIPTION} key="twitter:description" />
      <meta name="twitter:image" content={PORTRAIT_URL} key="twitter:image" />
      <meta name="twitter:image:alt" content="Jus with his grandmother in Detroit" key="twitter:image:alt" />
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
            jobTitle: ['Software Engineer', 'Entrepreneur', 'Creative Producer'],
            image: PORTRAIT_URL,
            sameAs: [GITHUB_PROFILE],
          },
        }),
      }} />
    </Head>

    <a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:p-3">
      Skip to content
    </a>
    <header className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-4 border-b border-[#d6ccc2] px-6 py-5 sm:px-10">
      <span className="font-serif text-xl font-bold">{NAME}</span>
      <nav aria-label="Primary" className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium sm:gap-x-8">
        <a className="hover:underline" href="#about">About</a>
        <a className="hover:underline" href="#work">Work</a>
        <a className="hover:underline" href="#favs">Favorites</a>
        <a className="hover:underline" href="#contact">Contact</a>
      </nav>
    </header>

    <main id="content" tabIndex={-1} className="mx-auto max-w-7xl px-6 sm:px-10">
      <section id="about" aria-labelledby="intro" className="grid items-center gap-10 py-12 md:grid-cols-2 md:gap-14 md:py-20">
        <div>
          <h1 id="intro" className="font-serif text-6xl leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
            {NAME}
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#53453f]">
            {DESCRIPTION} His creative background includes live performance.
          </p>
          <a className="mt-7 inline-flex bg-[#762039] px-5 py-3 font-semibold text-white hover:bg-[#57162a]" href="#work">
            Explore my work
          </a>
        </div>
        <figure className="mx-auto w-full max-w-md md:ml-auto md:mr-0">
          <Image
            src={PORTRAIT}
            alt="Jus with his grandmother in Detroit"
            width={500}
            height={500}
            sizes="(min-width: 768px) 448px, (min-width: 500px) 448px, 90vw"
            priority
            className="h-auto w-full"
          />
          <figcaption className="mt-3 text-sm text-[#53453f]">With my grandmother in Detroit</figcaption>
        </figure>
      </section>

      <section id="work" aria-labelledby="work-heading" className="grid gap-8 border-t border-[#d6ccc2] py-12 md:grid-cols-2 md:py-16">
        <div className="bg-[#762039] p-7 text-[#fffaf5] sm:p-10">
          <h2 id="work-heading" className={LABEL}>Featured work</h2>
          <h3 className="mt-4 font-serif text-4xl sm:text-5xl">{LEGATEPRO_NAME}</h3>
          <p className="mt-4 max-w-md leading-relaxed">LegatePro helps executors track estate tasks, organize documents, and manage estate accounting during probate.</p>
          <a className={`mt-6 inline-block font-semibold ${LINK}`} href={LEGATEPRO}>Visit LegatePro</a>
        </div>
        <div id="selected-works" className="border border-[#d6ccc2] p-7 sm:p-10">
          <h2 className={`${LABEL} text-[#8a263d]`}>Interview</h2>
          <p className="mt-4 font-serif text-4xl sm:text-5xl">Keep the Faith</p>
          <p className="mt-4 leading-relaxed text-[#53453f]">A conversation with Jus Buckingham on the ABE Podcast.</p>
          <a className={`mt-6 inline-block font-semibold text-[#762039] ${LINK}`} href={INTERVIEW}>Listen on Apple Podcasts</a>
        </div>
      </section>

      <section id="favs" aria-labelledby="favorites-heading" className="border-t border-[#d6ccc2] py-12 md:py-16">
        <h2 id="favorites-heading" className="font-serif text-4xl sm:text-5xl">Favorites</h2>
        <p id="interests" className="mt-3 text-[#53453f]">Interests include art, business, and technology.</p>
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
          <a className={`mt-3 inline-block break-all ${LINK}`} href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </div>
        <div className="space-y-3 text-sm text-[#e0d2c9]">
          <a className={LINK} href={GITHUB_PROFILE}>GitHub profile</a>
          <p>&copy; {new Date().getFullYear()} {NAME}</p>
        </div>
      </div>
    </footer>
  </div>
);

export default Home;
