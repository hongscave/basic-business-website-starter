import Head from 'next/head';
import Link from 'next/link';

export default function Services({ lang, translations }) {
  const t = translations.services;

  return (
    <>
      <Head>
        <title>{t.hero.title} | TJ Psychologist Consultant</title>
        <meta name="description" content={t.hero.description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
    
      <main className="pt-16 md:pt-20">
        <section className="relative py-20 md:py-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-primary-100" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-800">{t.hero.title}</h1>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto mt-4">{t.hero.description}</p>
            </div>
            
            <div className="mt-16">
              <h2 className="text-2xl font-semibold text-slate-800 mb-8">{t.hero.whatToExpect.title}</h2>
              <p className="text-slate-600 mb-8">{t.hero.whatToExpect.description}</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
              <div className="p-6 bg-slate-50 rounded-2xl hover:shadow-lg">
                <div className="text-4xl mb-4">{t.hero.steps.step1.number}</div>
                <h3 className="text-xl font-semibold text-slate-800 mb-2">{t.hero.steps.step1.title}</h3>
                <p className="text-slate-600 text-sm">{t.hero.steps.step1.description}</p>
              </div>
              <div className="p-6 bg-slate-50 rounded-2xl hover:shadow-lg">
                <div className="text-4xl mb-4">{t.hero.steps.step2.number}</div>
                <h3 className="text-xl font-semibold text-slate-800 mb-2">{t.hero.steps.step2.title}</h3>
                <p className="text-slate-600 text-sm">{t.hero.steps.step2.description}</p>
              </div>
              <div className="p-6 bg-slate-50 rounded-2xl hover:shadow-lg">
                <div className="text-4xl mb-4">{t.hero.steps.step3.number}</div>
                <h3 className="text-xl font-semibold text-slate-800 mb-2">{t.hero.steps.step3.title}</h3>
                <p className="text-slate-600 text-sm">{t.hero.steps.step3.description}</p>
              </div>
              <div className="p-6 bg-slate-50 rounded-2xl hover:shadow-lg">
                <div className="text-4xl mb-4">{t.hero.steps.step4.number}</div>
                <h3 className="text-xl font-semibold text-slate-800 mb-2">{t.hero.steps.step4.title}</h3>
                <p className="text-slate-600 text-sm">{t.hero.steps.step4.description}</p>
              </div>
            </div>

            <div className="mt-20 text-center">
              <a href={`/${lang}/contact`} className="inline-flex items-center px-8 py-4 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-700">
                {t.hero.cta.button}
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="bg-slate-900 text-white py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p>&copy; {new Date().getFullYear()} TJ Psychologist Consultant. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}

export async function getStaticPaths() {
  const paths = [
    { params: { lang: 'en' } },
    { params: { lang: 'cn' } },
    { params: { lang: 'tw' } },
    { params: { lang: 'jp' } },
    { params: { lang: 'es' } },
    { params: { lang: 'de' } },
    { params: { lang: 'fr' } },
    { params: { lang: 'kr' } },
  ];
  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  const lang = params.lang;
  try {
    const locale = await import(`@/locales/${lang}.json`);
    return {
      props: { lang, translations: locale.default },
    };
  } catch (error) {
    return { notFound: true };
  }
}