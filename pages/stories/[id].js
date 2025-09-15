import { useRouter } from 'next/router';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';

// `getStaticPaths` sari possible paths (story IDs) ko define karta hai
export async function getStaticPaths() {
  const fs = require('fs');
  const path = require('path');
  const storiesFilePath = path.join(process.cwd(), 'data', 'stories.json');
  const fileContents = fs.readFileSync(storiesFilePath, 'utf8');
  const stories = JSON.parse(fileContents);

  const paths = stories.map((story) => ({
    params: { id: story.id },
  }));

  return { paths, fallback: false }; // fallback: false ka matlab hai ke agar koi aisi ID aayi jo paths mein nahin hai to 404 page dikhao
}

// `getStaticProps` specific story ka data fetch karta hai
export async function getStaticProps({ params }) {
  const fs = require('fs');
  const path = require('path');
  const storiesFilePath = path.join(process.cwd(), 'data', 'stories.json');
  const fileContents = fs.readFileSync(storiesFilePath, 'utf8');
  const stories = JSON.parse(fileContents);

  const story = stories.find((s) => s.id === params.id);

  if (!story) {
    return {
      notFound: true, // Agar story na mile to 404 page show karein
    };
  }

  return {
    props: {
      story,
    },
  };
}

function SingleStoryPage({ story }) {
  const router = useRouter();

  if (router.isFallback) {
    return <div className="text-center py-10 text-xl font-semibold">Loading...</div>;
  }

  const formattedDate = new Date(story.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <>
      <Head>
        <title>{story.title}</title>
        <meta name="description" content={story.excerpt} />
        {/* Open Graph / Social Media tags */}
        <meta property="og:title" content={story.title} />
        <meta property="og:description" content={story.excerpt} />
        <meta property="og:image" content={story.image} />
        <meta property="og:url" content={`https://yourwebsite.com/stories/${story.id}`} />
        <meta property="og:type" content="article" />
      </Head>

      <section className="container mx-auto my-10 p-6 bg-white rounded-lg shadow-xl max-w-4xl">
        <Link href="/stories" className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors duration-200 mb-6 text-lg font-medium">
          <svg className="w-5 h-5 ml-2 transform rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
          </svg>
          Back
        </Link>

        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-4 font-urdu leading-tight">
          {story.title}
        </h1>
        <p className="text-gray-600 text-lg mb-6 border-b pb-4">
          Author: <span className="font-semibold">{story.author}</span> | Date: {formattedDate}
        </p>

        <div className="relative w-full h-80 mb-8 rounded-lg overflow-hidden">
          <Image
            src={story.image}
            alt={story.title}
            layout="fill"
            objectFit="cover"
            className="rounded-lg"
          />
        </div>

        <div className="prose prose-lg text-gray-700 leading-relaxed font-urdu" dangerouslySetInnerHTML={{ __html: story.content }}>
          {/* Story content yahan render hoga */}
        </div>
      </section>
    </>
  );
}

export default SingleStoryPage;