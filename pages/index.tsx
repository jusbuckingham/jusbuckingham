import type { NextPage } from 'next';
import Head from 'next/head';
import Image from 'next/image';
import { useRef, useState } from 'react';

const SITE_URL = 'https://jusbuckingham.com/';
const CONTACT_EMAIL = 'jus.buckingham@gmail.com';
const PORTRAIT = '/images/grama-and-jus.jpeg';
const PORTRAIT_URL = new URL(PORTRAIT, SITE_URL).href;
const LEGATEPRO = 'https://legatepro.com/';
const LEGATEPRO_RESOURCES = new URL('/knowledge-center', LEGATEPRO).href;
const GITHUB_PROFILE = 'https://github.com/jusbuckingham';
const NAME = 'Jus Buckingham';
const TITLE = `${NAME} | Software Engineer & LegatePro Founder`;
const LEGATEPRO_NAME = 'LegatePro';
const DESCRIPTION = `${NAME} is a software engineer, entrepreneur, and creative producer. He founded ${LEGATEPRO_NAME}, probate software for executors.`;
const LINK = 'underline decoration-1 underline-offset-4 hover:decoration-2';
const LABEL = 'text-sm font-semibold uppercase tracking-widest';

function ConsultingRequest({ label, subject }: { label: string; subject: string }) {
  const draftField = useRef<HTMLTextAreaElement>(null);
  const [copyStatus, setCopyStatus] = useState('');
  const body = [
    'Hi Jus,',
    '',
    `I’d like to request a 30-minute session about ${subject.toLowerCase()}.`,
    '',
    'What I’d like to discuss:',
    'Times that work for me (including my time zone):',
    '',
    'Thanks,',
  ].join('\n');
  const emailLink = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject + ' request')}&body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}`;

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(body);
      setCopyStatus('Message copied.');
    } catch {
      draftField.current?.focus();
      draftField.current?.select();
      setCopyStatus('Copy the selected text and paste it into your email.');
    }
  }

  return (
    <details className="mt-5">
      <summary className="cursor-pointer font-semibold text-[#762039] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
        {label}
      </summary>
      <div className="mt-4 space-y-3">
        <p>
          <a className={`font-semibold text-[#762039] ${LINK}`} href={emailLink}>Open email app</a>
        </p>
        <p className="text-sm text-[#53453f]">
          If your email app doesn’t open, copy the message and send it to <span className="break-all font-semibold">{CONTACT_EMAIL}</span>.
        </p>
        <textarea
          ref={draftField}
          aria-label={`${subject} email draft`}
          className="block w-full resize-y rounded-sm border border-[#d6ccc2] bg-[#fffaf5] p-3 text-base text-[#231b19]"
          defaultValue={body}
          readOnly
          rows={7}
        />
        <button
          type="button"
          className="rounded-sm border border-[#762039] px-3 py-2 font-semibold text-[#762039] hover:bg-[#f8f5ef] focus-visible:outline focus-visible:outline-2"
          onClick={copyMessage}
        >
          Copy message
        </button>
        <p role="status" className="text-sm text-[#53453f]">{copyStatus}</p>
      </div>
    </details>
  );
}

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
    <header className="border-b border-[#d6ccc2]">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-4 px-6 py-5 sm:px-10">
        <span className="font-serif text-xl font-bold">{NAME}</span>
        <nav aria-label="Primary" className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium sm:gap-x-8">
          <a className="hover:underline" href="#about">About</a>
          <a className="hover:underline" href="#work">Work</a>
          <a className="hover:underline" href="#consulting">Consulting</a>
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
          <p className="mt-4 font-serif text-2xl italic text-[#762039]">Renaissance Man</p>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-[#53453f] sm:text-xl">
            {DESCRIPTION}
          </p>
          <a className="mt-7 inline-flex rounded-sm bg-[#762039] px-5 py-3 font-semibold text-white hover:bg-[#57162a]" href="#work">
            See my work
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
        <p id="interests" className="max-w-2xl text-lg leading-relaxed text-[#53453f] md:col-span-2">
          Jus&#39; background includes software development, creative production, and live performance. His interests span art, business, and technology, with an emphasis on design and storytelling.
        </p>
      </section>

      <section id="work" aria-labelledby="work-heading" className="grid gap-9 rounded-sm bg-[#541a2c] p-7 text-[#fffaf5] sm:p-10 md:grid-cols-[1.35fr_1fr] md:gap-12 lg:p-14">
        <div>
          <p className={`${LABEL} text-[#eed0d9]`}>Featured work</p>
          <h2 id="work-heading" className="mt-3 font-serif text-5xl tracking-tight sm:text-6xl">{LEGATEPRO_NAME}</h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed">While administering an estate, Jus saw how easily tasks and records get scattered across spreadsheets, email, and paper files. He built LegatePro to give executors one place to organize documents, track tasks and expenses, and prepare estate accounting reports.</p>
          <a className="mt-6 inline-flex rounded-sm bg-[#fffaf5] px-5 py-3 font-semibold text-[#541a2c] outline-[#fffaf5] hover:bg-[#f1e1e6]" href={LEGATEPRO}>Visit LegatePro</a>
        </div>
        <div className="self-center border-t border-[#a87185] pt-7 md:border-l md:border-t-0 md:pl-8 md:pt-0">
          <h3 className="font-serif text-3xl tracking-tight">Resources for executors</h3>
          <p className="mt-3 max-w-md leading-relaxed text-[#f5dde5]">LegatePro’s Knowledge Center includes checklists for executors and guides to estate inventory, probate accounting, and recordkeeping.</p>
          <a className={`mt-4 inline-block font-semibold ${LINK}`} href={LEGATEPRO_RESOURCES}>Browse the probate guides</a>
        </div>
      </section>

      <section id="consulting" aria-labelledby="consulting-heading" className="mt-12 border-b border-[#d6ccc2] pb-12 md:mt-16 md:pb-16">
        <h2 id="consulting-heading" className="font-serif text-4xl tracking-tight sm:text-5xl">Consulting</h2>
        <p className="mt-3 text-base text-[#53453f]">Sessions are 30 minutes on Google Meet.</p>
        <p className="mt-2 max-w-xl text-[#53453f]">Email Jus to request a session. He’ll share the rate before you confirm and invoice you separately.</p>
        <div className="mt-7 grid gap-4 md:grid-cols-2">
          <div className="border border-[#d6ccc2] bg-[#f2ebe3] p-6 sm:p-8">
            <h3 className="font-serif text-3xl tracking-tight">Probate workflow consulting</h3>
            <p className="mt-3 max-w-md leading-relaxed text-[#53453f]">For executors looking for a practical way to organize estate records, track responsibilities, and choose tools for the work.</p>
            <ConsultingRequest label="Request a probate session" subject="Probate workflow consulting" />
          </div>
          <div className="border border-[#d6ccc2] bg-[#f2ebe3] p-6 sm:p-8">
            <h3 className="font-serif text-3xl tracking-tight">Technology &amp; AI consulting</h3>
            <p className="mt-3 max-w-md leading-relaxed text-[#53453f]">For teams exploring AI tools, evaluating where automation can help, or turning a software idea into a practical prototype.</p>
            <ConsultingRequest label="Request an AI consulting session" subject="Technology and AI consulting" />
          </div>
        </div>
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
          <a className={`mt-3 inline-block break-all ${LINK}`} href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </div>
        <div className="space-y-3 text-sm text-[#e0d2c9]">
          <a className={LINK} href={GITHUB_PROFILE}>GitHub profile</a>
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
