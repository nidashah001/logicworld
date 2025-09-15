// pages/blogs/index.js
import Head from 'next/head';
import { getSortedPostsData } from '../../lib/posts'; // Path sahi karen
import BlogCard from '../../components/BlogCard'; // Path sahi karen

// Static Site Generation (SSG) ke liye data fetch karen
export async function getStaticProps() {
  const allPostsData = getSortedPostsData();
  return {
    props: {
      allPostsData,
    },
  };
}

export default function Blogs({ allPostsData }) {
  return (
    <div className="min-h-screen py-12">
      <Head>
        <title> Blogs - Latest Articles</title>
        <meta name="description" content="Hamare latest blog posts aur articles padhen." />
      </Head>

      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-extrabold text-gray-900 text-center mb-12">Our Latest Blogs</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allPostsData.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </div>
  );
}