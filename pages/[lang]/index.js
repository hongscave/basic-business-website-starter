import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Head from 'next/head';
import Link from 'next/link';

export default function Home({ lang, translations }) {
  const t = translations;

  return (
    <>
      <Head>
        <title>{t.home.hero.title} | TJ Psychologist Consultant</title>
        <meta name="description" content={t.home.hero.description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main className="pt-16 md:pt-20">
        <section className="relative py-20 md:py-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-primary-100" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-800 leading-tight">
                  {t.home.hero.title}
                </h1>
                <p className="text-lg text-slate-600 leading-relaxed">
                  {t.home.hero.description}
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="inline-flex justify-center items-center px-6 py-3 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-700 transition-colors">
                    {t.home.hero.getStarted}
                  </button>
                  <a
                    href={`/${lang}/services`}
                    className="inline-flex justify-center items-center px-6 py-3 bg-white text-primary-600 font-semibold rounded-xl border-2 border-primary-200 hover:border-primary-300 transition-colors"
                  >
                    {t.home.hero.viewServices}
                  </a>
                </div>
              </div>
              <div className="hidden md:block relative">
                <div className="absolute -top-20 -right-20 w-96 h-96 bg-primary-200 rounded-full blur-3xl opacity-30" />
                <div className="relative bg-white p-8 rounded-2xl shadow-xl">
                  <img
                    src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&h=700&fit=crop"
                    alt="Therapy session"
                    className="w-full h-80 object-cover rounded-xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
                {t.home.services.title}
              </h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                {t.home.services.description}
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-6 bg-slate-50 rounded-2xl hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">👤</div>
                <h3 className="text-xl font-semibold text-slate-800 mb-2">
                  {t.services.hero.title}
                </h3>
                <p className="text-slate-600 text-sm">
                  {t.services.hero.description}
                </p>
              </div>
              <div className="p-6 bg-slate-50 rounded-2xl hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">💑</div>
                <h3 className="text-xl font-semibold text-slate-800 mb-2">
                  {t.services.hero.steps.step1.title}
                </h3>
                <p className="text-slate-600 text-sm">
                  {t.services.hero.steps.step1.description}
                </p>
              </div>
              <div className="p-6 bg-slate-50 rounded-2xl hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">🧠</div>
                <h3 className="text-xl font-semibold text-slate-800 mb-2">
                  {t.services.hero.steps.step2.title}
                </h3>
                <p className="text-slate-600 text-sm">
                  {t.services.hero.steps.step2.description}
                </p>
              </div>
              <div className="p-6 bg-slate-50 rounded-2xl hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">🌿</div>
                <h3 className="text-xl font-semibold text-slate-800 mb-2">
                  {t.services.hero.steps.step3.title}
                </h3>
                <p className="text-slate-600 text-sm">
                  {t.services.hero.steps.step3.description}
                </p>
              </div>
            </div>
            <div className="text-center mt-10">
              <a
                href={`/${lang}/services`}
                className="inline-flex items-center text-primary-600 font-semibold hover:text-primary-800"
              >
                {t.home.services.viewAll}
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>
        </section>

        <section className="py-20 bg-primary-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
                {t.home.testimonials.title}
              </h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                {t.home.testimonials.description}
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="p-8 bg-white rounded-2xl shadow-sm">
                <p className="text-slate-600 mb-4 italic">
                  &ldquo;{t.home.testimonials.sarah.text}&rdquo;
                </p>
                <p className="font-semibold text-slate-800">- {t.home.testimonials.sarah.name}</p>
              </div>
              <div className="p-8 bg-white rounded-2xl shadow-sm">
                <p className="text-slate-600 mb-4 italic">
                  &ldquo;{t.home.testimonials.john.text}&rdquo;
                </p>
                <p className="font-semibold text-slate-800">- {t.home.testimonials.john.name}</p>
              </div>
              <div className="p-8 bg-white rounded-2xl shadow-sm">
                <p className="text-slate-600 mb-4 italic">
                  &ldquo;{t.home.testimonials.emily.text}&rdquo;
                </p>
                <p className="font-semibold text-slate-800">- {t.home.testimonials.emily.name}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-primary-600">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              {t.home.cta.title}
            </h2>
            <p className="text-lg text-primary-100 mb-8 max-w-2xl mx-auto">
              {t.home.cta.description}
            </p>
            <a
              href={`/${lang}/contact`}
              className="inline-flex justify-center items-center px-8 py-4 bg-white text-primary-600 font-semibold rounded-xl hover:bg-primary-50 transition-colors"
            >
              {t.home.cta.button}
            </a>
          </div>
        </section>
      </main>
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
      props: {
        lang,
        translations: locale.default,
      },
    };
  } catch (error) {
    return {
      notFound: true,
    };
  }
}