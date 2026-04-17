import Head from 'next/head';
import Link from 'next/link';
import getAllPosts from '@/lib/getAllPosts';

export default function BlogPage({ posts }) {
  return (
    <>
      <Head>
        <title>Blog - TJ Psychologist Consultant</title>
        <meta name="description" content="Latest insights and resources on mental health and wellness" />
      </Head>
  
      <main className="pt-16 py-12">
        <section className="py-12 bg-gradient-to-br from-primary-50 via-white to-primary-100">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">Blog</h1>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">Latest insights and resources on mental health and wellness</p>
            </div>
          </div>
        </section>

        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            {posts.length === 0 ? (
              <p className="text-center text-slate-600">No posts yet.</p>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {posts.map(post => (
                  <article key={post.slug} className="bg-slate-50 rounded-2xl p-6 hover:shadow-lg transition-shadow">
                    <h2 className="text-xl font-semibold text-slate-800 mb-2">
                      <Link href={`/en/blog/${post.slug}`} className="hover:text-primary-600">
                        {post.title}
                      </Link>
                    </h2>
                    <p className="text-sm text-slate-500 mb-3">{post.date}</p>
                    <p className="text-slate-600 mb-4">{post.excerpt}</p>
                    <Link href={`/en/blog/${post.slug}`} className="text-primary-600 font-semibold hover:text-primary-800">
                      Read more →
                    </Link>
                  </article>
                ))}
              </div>
            )}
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

export async function getStaticProps() {
  const posts = getAllPosts();
  return {
    props: { posts },
  };
}