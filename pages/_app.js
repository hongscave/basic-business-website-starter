import "@/styles/globals.css";
import Layout from '@/components/Layout';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function App({ Component, pageProps }) {
  return (
    <Layout title={pageProps.title || 'TJ Psychologist Consultant'}>
      <Header lang={pageProps.lang} />
      <main className="pt-16 md:pt-20">
        <Component {...pageProps} />
      </main>
      <Footer />
    </Layout>
  );
}