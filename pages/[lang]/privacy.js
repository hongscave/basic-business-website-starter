import Head from 'next/head';
import Link from 'next/link';

export default function Privacy({ lang, translations }) {
  const t = translations.privacy;
  const sections = Object.values(t.sections);

  return (
    <>
      <Head>
        <title>{t.hero.title} | TJ Psychologist Consultant</title>
        <meta name="description" content={t.hero.description} />
      </Head>
    
      <main className="pt-16 py-12">
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="text-4xl font-bold text-slate-800 mb-4">{t.hero.title}</h1>
          <p className="text-lg text-slate-600 mb-8">{t.hero.description}</p>
          
          {sections.map((section, idx) => (
            <div key={idx} className="mb-8">
              <h2 className="text-xl font-semibold text-slate-800 mb-3">{section.title}</h2>
              {section.intro && <p className="text-slate-600 mb-2">{section.intro}</p>}
              {section.list && (
                <ul className="list-disc list-inside text-slate-600 space-y-1 mb-2">
                  {section.list.map((item, i) => <li key={i}>{item}</li>)}
                </ul>
              )}
              {section.text && <p className="text-slate-600">{section.text}</p>}
              {section.detail && <p className="text-slate-600 mt-2">{section.detail}</p>}
            </div>
          ))}
          
          <p className="text-slate-500 text-sm mt-8">{t.footer.lastUpdated}</p>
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