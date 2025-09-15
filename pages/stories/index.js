import StoryCard from '../../components/StoryCard';
import Head from 'next/head';

// `getStaticProps` build time par data fetch karta hai
export async function getStaticProps() {
  const fs = require('fs');
  const path = require('path');
  const storiesFilePath = path.join(process.cwd(), 'data', 'stories.json');
  const fileContents = fs.readFileSync(storiesFilePath, 'utf8');
  const stories = JSON.parse(fileContents);

  // Stories ko tareekh ke mutabiq sort karein
  const sortedStories = stories.sort((a, b) => new Date(b.date) - new Date(a.date));

  return {
    props: {
      stories: sortedStories,
    },
  };
}

function StoriesPage({ stories }) {
  return (
    <>
      <Head>
        <title>Stories</title>
        <meta name="description" content="Hamari website ki tamam dilchasp kahaniyan." />
      </Head>

      <section className=" py-16 px-4 text-center">
        <div className="container mx-auto">
          <h1 className="text-5xl font-extrabold text-white mb-4 font-urdu">
            Exciting Stories
          </h1>
          <p className="text-xl text-gray-600 font-urdu">
            Dive into the New World , New imagination
          </p>
        </div>
      </section>

      <section className="container mx-auto my-12 px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {stories.map((story) => (
            <StoryCard key={story.id} story={story} />
          ))}
        </div>
      </section>
    </>
  );
}

export default StoriesPage;