import '../globals.css'
import type { AppProps } from "next/app";
import Head from "next/head";
import Script from "next/script";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <link rel="stylesheet" href="/assets/build/css/main.css" />
        <link rel="stylesheet" href="/assets/build/css/legacy-overrides.css" />
        <link href="https://fonts.googleapis.com/css2?family=Roboto+Slab:wght@100;200;300;400;500;700;900&display=swap"
          rel="stylesheet"
        />
      </Head>

      <Component {...pageProps} />

      <Script
        src="https://code.jquery.com/jquery-3.6.0.min.js"
        strategy="beforeInteractive"
      />
      <Script
        src="/assets/build/js/main.js"
        strategy="afterInteractive"
      />
    </>
  );
}
