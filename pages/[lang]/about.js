import Head from 'next/head';
import Link from 'next/link';

export default function About({ lang, translations }) {
  const t = translations.about;

  return (
    <>
      <Head>
        <title>{t.hero.title} | TJ Psychologist Consultant</title>
        <meta name="description" content={t.hero.description} />
      </Head>
   
      <main className="pt-16 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl font-bold text-slate-800 mb-4">{t.hero.title}</h1>
          <p className="text-lg text-slate-600 mb-8">{t.hero.description}</p>
          
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <div className="p-6 bg-slate-50 rounded-2xl">
              <h3 className="text-xl font-semibold text-slate-800 mb-2">{t.approach.evidenceBased.title}</h3>
              <p className="text-slate-600 text-sm">{t.approach.evidenceBased.description}</p>
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl">
              <h3 className="text-xl font-semibold text-slate-800 mb-2">{t.approach.compassionateCare.title}</h3>
              <p className="text-slate-600 text-sm">{t.approach.compassionateCare.description}</p>
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl">
              <h3 className="text-xl font-semibold text-slate-800 mb-2">{t.approach.personalizedTreatment.title}</h3>
              <p className="text-slate-600 text-sm">{t.approach.personalizedTreatment.description}</p>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6 mt-12">
            <div className="p-6 bg-slate-50 rounded-2xl">
              <h3 className="text-xl font-semibold text-slate-800 mb-2">{t.credentials.phd.title}</h3>
              <p className="text-slate-600 text-sm">{t.credentials.phd.subtitle}</p>
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl">
              <h3 className="text-xl font-semibold text-slate-800 mb-2">{t.credentials.licensed.title}</h3>
              <p className="text-slate-600 text-sm">{t.credentials.licensed.subtitle}</p>
            </div>
          </div>
          
          <div className="mt-12">
            <h2 className="text-2xl font-semibold text-slate-800 mb-4">{t.story.title}</h2>
            <p className="text-slate-600 mb-4">{t.story.paragraph1}</p>
            <p className="text-slate-600 mb-4">{t.story.paragraph2}</p>
            <p className="text-slate-600">{t.story.paragraph3}</p>
          </div>
          
          <div className="mt-12 p-6 bg-primary-50 rounded-2xl">
            <h3 className="text-xl font-semibold text-slate-800 mb-4">{t.whyChooseUs.title}</h3>
            <ul className="space-y-2 text-slate-600">
              <li>✓ {t.whyChooseUs.confidential}</li>
              <li>✓ {t.whyChooseUs.flexible}</li>
              <li>✓ {t.whyChooseUs.virtual}</li>
              <li>✓ {t.whyChooseUs.insurance}</li>
            </ul>
          </div>
        </div>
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
    { params: { lang: 'en' } },{ params: { lang: 'cn' } },{ params: { lang: 'tw' } },
    { params: { lang: 'jp' } },{ params: { lang: 'es' } },{ params: { lang: 'de' } },
    { params: { lang: 'fr' } },{ params: { lang: 'kr' } },
  ];
  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  const lang = params.lang;
  try {
    const locale = await import(`@/locales/${lang}.json`);
    return { props: { lang, translations: locale.default } };
  } catch (error) {
    return { notFound: true };
  }
}