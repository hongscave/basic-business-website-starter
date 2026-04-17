import Head from 'next/head';

export default function Layout({ children, title = 'TJ Psychologist Consultant' }) {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content="Professional psychology consulting services to help you achieve mental wellness and personal growth." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <div className="min-h-screen bg-slate-50">
        {children}
      </div>
    </>
  );
}