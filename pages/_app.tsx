import type { AppProps } from 'next/app';
import Head from 'next/head';
import '../styles/globals.css';

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#541a2c" />
        <meta property="og:type" content="website" key="og:type" />
        <meta property="og:url" content="https://jusbuckingham.com/" key="og:url" />
        <meta name="twitter:card" content="summary_large_image" key="twitter:card" />

        <link rel="icon" href="/images/favicon.png" type="image/png" />
        <meta property="og:site_name" content="Jus Buckingham" key="og:site_name" />
        <meta property="og:locale" content="en_US" key="og:locale" />
        <link rel="canonical" href="https://jusbuckingham.com/" key="canonical" />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" key="robots" />
        <meta
          name="googlebot"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
          key="googlebot"
        />
        <meta name="author" content="Jus Buckingham" />
      </Head>
      <Component {...pageProps} />
    </>
  );
}

export default MyApp;