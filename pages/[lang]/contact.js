import Head from 'next/head';
import Link from 'next/link';

export default function Contact({ lang, translations }) {
  const t = translations.contact;

  return (
    <>
      <Head>
        <title>{t.hero.title} | TJ Psychologist Consultant</title>
        <meta name="description" content={t.hero.description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
   
      <main className="pt-16 md:pt-20">
        <section className="py-20 bg-gradient-to-br from-primary-50 via-white to-primary-100">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h1 className="text-4xl font-bold text-slate-800 mb-4">{t.hero.title}</h1>
            <p className="text-lg text-slate-600">{t.hero.description}</p>
          </div>
        </section>
        <section className="py-12 max-w-4xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-semibold text-slate-800 mb-4">{t.getInTouch.title}</h2>
              <p className="text-slate-600 mb-6">{t.getInTouch.description}</p>
              <div className="space-y-3 text-slate-600">
                <p>📧 {t.contactInfo.email.title}: abc@tj.com</p>
                <p>📍 {t.contactInfo.location.title}: {t.contactInfo.location.address}</p>
                <p>🕒 {t.contactInfo.hours.title}: {t.contactInfo.hours.weekdays}</p>
              </div>
              <div className="mt-6 bg-primary-50 p-6 rounded-2xl">
                <h3 className="font-semibold text-slate-800 mb-2">{t.sendMessage.title}</h3>
                <p className="text-sm text-slate-600 mb-4">{t.sendMessage.note}</p>
                <a href="mailto:abc@tj.com" className="inline-block px-6 py-3 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-700">
                  {t.sendMessage.emailButton}
                </a>
              </div>
            </div>
            <div className="bg-slate-50 p-6 rounded-2xl">
              <h3 className="font-semibold text-slate-800 mb-4">{t.faq.title}</h3>
              <div className="space-y-4 text-sm">
                <div><h4 className="font-semibold text-slate-800">{t.faq.schedule.question}</h4><p className="text-slate-600">{t.faq.schedule.answer}</p></div>
                <div><h4 className="font-semibold text-slate-800">{t.faq.virtual.question}</h4><p className="text-slate-600">{t.faq.virtual.answer}</p></div>
                <div><h4 className="font-semibold text-slate-800">{t.faq.firstSession.question}</h4><p className="text-slate-600">{t.faq.firstSession.answer}</p></div>
                <div><h4 className="font-semibold text-slate-800">{t.faq.confidentiality.question}</h4><p className="text-slate-600">{t.faq.confidentiality.answer}</p></div>
              </div>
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