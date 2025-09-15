// pages/blogs/[slug].js
import Head from 'next/head';
import Link from 'next/link'; // Link component import karen
import { getAllPostSlugs, getPostData } from '../../lib/posts'; // Path sahi karen

// Sabhi possible blog post paths (slugs) ko define karen
export async function getStaticPaths() {
  const paths = getAllPostSlugs();
  return {
    paths,
    fallback: false, // false ka matlab hai ki jo paths yahan define nahi hain, unke liye 404 page dikhao
  };
}

// Har blog post ke liye data fetch karen
export async function getStaticProps({ params }) {
  const postData = await getPostData(params.slug);
  return {
    props: {
      postData,
    },
  };
}

export default function Post({ postData }) {
  const formattedDate = new Date(postData.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="min-h-screen  py-12">
      <Head>
        <title>{postData.title}</title>
        <meta name="description" content={postData.excerpt} />
      </Head>

      <div className="container mx-auto px-4 max-w-3xl bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">{postData.title}</h1>
        <p className="text-gray-600 text-sm mb-6">
          By {postData.author} on {formattedDate}
        </p>

        {postData.image && (
          <div className="relative h-64 w-full mb-8">
            {/* next/image component ko yahan use kar sakte hain agar aap image ko public folder mein rakhen
                ya next.config.js mein external domain add karen.
                Filhal, simple img tag istemal kar raha hoon for quick setup. */}
            <img
              src={postData.image}
              alt={postData.title}
              className="rounded-lg object-cover w-full h-full"
            />
          </div>
        )}

        <div
          className="prose prose-lg max-w-none text-gray-800 leading-relaxed" // tailwindcss/typography plugin ke liye
          dangerouslySetInnerHTML={{ __html: postData.contentHtml }}
        />
        
        <div className="mt-10 pt-6 border-t border-gray-200">
          <p>
            <Link href="/blogs" className="text-blue-600 hover:underline font-medium">
              &larr; Back
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}