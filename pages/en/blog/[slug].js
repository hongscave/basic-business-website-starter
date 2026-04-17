import Head from 'next/head';
// 1. Import remark
import { remark } from 'remark';
import html from 'remark-html';

export default function BlogPost({ post }) {
  return (
    <>
      <Head>
        <title>{post?.title || 'Blog Post'} | TJ Psychologist Consultant</title>
        <meta name="description" content={post?.excerpt || 'Mental health insights and resources'} />
      </Head>
     
      <main className="pt-16 md:pt-20 py-12">
        <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-slate-800 mb-4">{post?.title || 'Blog Post'}</h1>
          <div className="text-slate-600 mb-8">{post?.date || ''}</div>
          {/* Now post.content is actual HTML */}
          <div 
            className="prose prose-lg max-w-none" 
            dangerouslySetInnerHTML={{ __html: post?.content || '' }} 
          />
        </article>
      </main>
      {/* ... footer code ... */}
    </>
  );
}

export async function getStaticProps({ params }) {
  const rawPost = require(`../../../lib/getPostBySlug.js`)(params.slug);
  
  // 2. CONVERT MARKDOWN TO HTML
  const processedContent = await remark()
    .use(html)
    .process(rawPost.content);
  const contentHtml = processedContent.toString();

  return { 
    props: { 
      post: {
        ...rawPost,
        content: contentHtml // Replace raw markdown with HTML
      } 
    } 
  };
}

// ... getStaticPaths stays the same ...

export async function getStaticPaths() {
  const posts = [
    'understanding-anxiety',
    'depression-help-guide',
    'stress-management-tips',
    'building-healthy-relationships',
    'mindfulness-meditation',
  ].map((slug) => ({ params: { slug } }));
  return { paths: posts, fallback: false };
}
