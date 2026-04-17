const path = require('path');
const fs = require('fs');
const matter = require('gray-matter');

const getPostBySlug = (slug) => {
  const fullPath = path.join(process.cwd(), '_posts', `${slug}.md`);
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);
  return { 
    slug, 
    title: data.title, 
    date: data.date, 
    excerpt: data.excerpt,
    content 
  };
};

module.exports = getPostBySlug;