// lib/posts.js
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';

const postsDirectory = path.join(process.cwd(), 'data/blogs');

export function getSortedPostsData() {
  // data/blogs ke andar files ke naam uthaen
  const fileNames = fs.readdirSync(postsDirectory);
  const allPostsData = fileNames.map((fileName) => {
    // ".md" hata kar slug (id) uthaen
    const slug = fileName.replace(/\.md$/, '');

    // Markdown file ko string ke taur par read karen
    const fullPath = path.join(postsDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, 'utf8');

    // gray-matter ka istemal karke post ke metadata (front matter) ko parse karen
    const matterResult = matter(fileContents);

    // FIX: Date object ko string mein convert karein
    // Pehle saare data ko spread karein, phir 'date' ko override karein
    const postData = {
      slug,
      ...matterResult.data, // Yahan matterResult.data se original date object bhi aayega
      // Date ko ISO string mein convert karein ताकि JSON serializable ho
      // Yeh line previous 'date' property ko override kar degi agar matterResult.data mein Date object tha
      date: matterResult.data.date ? new Date(matterResult.data.date).toISOString() : '',
    };

    return postData;
  });

  // Posts ko date ke hisab se sort karen (latest pehle)
  // Ab string dates ko compare kar sakte hain
  return allPostsData.sort((a, b) => {
    if (a.date < b.date) {
      return 1;
    } else if (a.date > b.date) {
      return -1;
    } else {
      return 0; // Dates are equal
    }
  });
}

export function getAllPostSlugs() {
  const fileNames = fs.readdirSync(postsDirectory);
  return fileNames.map((fileName) => {
    return {
      params: {
        slug: fileName.replace(/\.md$/, ''),
      },
    };
  });
}

export async function getPostData(slug) {
  const fullPath = path.join(postsDirectory, `${slug}.md`);
  const fileContents = fs.readFileSync(fullPath, 'utf8');

  // gray-matter ka istemal karke post ke metadata ko parse karen
  const matterResult = matter(fileContents);

  // remark ka istemal karke markdown ko HTML string mein convert karen
  const processedContent = await remark()
    .use(html)
    .process(matterResult.content);
  const contentHtml = processedContent.toString();

  // FIX: Yahan bhi Date object ko string mein convert karein
  const postData = {
    slug,
    contentHtml,
    ...matterResult.data, 
    date: matterResult.data.date ? new Date(matterResult.data.date).toISOString() : '',
  };

  return postData;
}