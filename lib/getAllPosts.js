const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');

function getAllPosts() {
  const postsDir = path.join(process.cwd(), '_posts');
  const files = fs.readdirSync(postsDir).filter(f => f.endsWith('.md'));

  const posts = files.map(file => {
    const slug = file.replace('.md', '');
    const content = fs.readFileSync(path.join(postsDir, file), 'utf8');
    const { data } = matter(content);
    return { slug, title: data.title, date: data.date, excerpt: data.excerpt };
  });

  return posts.sort((a, b) => new Date(b.date) - new Date(a.date));
}

module.exports = getAllPosts;