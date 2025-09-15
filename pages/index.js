import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import fs from 'fs'; // Import File System module
import path from 'path'; // Import Path module

import SectionHeader from "@/components/SectionHeader";
import AnimatedSection from '@/components/AnimatedSection';
import BlogCard from '../components/BlogCard'; // Your existing BlogCard
import StoryCard from '../components/StoryCard'; // Our new StoryCard component

import { getSortedPostsData } from '../lib/posts'; // Your existing posts data function

export async function getStaticProps() {
  // Existing: Fetch latest blog posts
  const allPostsData = getSortedPostsData();
  const latestThreePosts = allPostsData.slice(0, 3);

  // New: Fetch latest stories
  const storiesFilePath = path.join(process.cwd(), 'data', 'stories.json');
  let latestStories = [];
  try {
    const fileContents = fs.readFileSync(storiesFilePath, 'utf8');
    const stories = JSON.parse(fileContents);
    // Sort latest stories by date (newest first)
    const sortedStories = stories.sort((a, b) => new Date(b.date) - new Date(a.date));
    latestStories = sortedStories.slice(0, 3); // Only the first 3 stories
  } catch (error) {
    console.error('Error loading stories for home page:', error);
    // Handle error gracefully, e.g., return an empty array for stories
    latestStories = [];
  }

  return {
    props: {
      latestThreePosts,
      latestStories, // Now stories will also be available in props
    },
    revalidate: 60, // Re-generate every 60 seconds (ISR)
  };
}

export default function Home({ latestThreePosts, latestStories }) {
  // State for subscription modal
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subscriptionMessage, setSubscriptionMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setSubscriptionMessage('');

    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email }),
      });

      const data = await response.json();

      if (response.ok) {
        setSubscriptionMessage(data.message);
        setName('');
        setEmail('');
        // You can choose to close the modal here after a short delay
        // setTimeout(() => setShowSubscriptionModal(false), 2000);
      } else {
        setSubscriptionMessage(`Error: ${data.message || 'Something went wrong!'}`);
      }
    } catch (error) {
      console.error('Subscription failed:', error);
      setSubscriptionMessage('Network error, please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>Logic-World - Dive into Logic-World</title>
        <meta name="description" content="Welcome to Logic-World! Explore our latest blogs and engaging stories." />
      </Head>

      <div className="container mx-auto px-4 py-16">
        {/* Homepage intro or "blur text" section as you requested */}
        <div className='flex justify-center items-center'>
          <button
            onClick={() => {
              setShowSubscriptionModal(true);
              setSubscriptionMessage(''); // Clear previous messages
            }}
            className="px-15 py-6 bg-gradient-to-r from-black to-orange-600 text-white font-bold text-xl rounded-full shadow-lg hover:from-pink-600 hover:to-yellow-700 transition-all duration-300 transform hover:scale-105 active:scale-95"
          >
            Subscribe Now
          </button>
        </div>
        <AnimatedSection animationType="fadeInUp" delay={0.1}>
          <div className="text-center mb-16">
            <p className="text-xl text-gray-700 italic max-w-3xl mx-auto mt-8">
              Explore our latest Blogs, Articles, and recent posts on Instagram/YouTube.
            </p>
          </div>
        </AnimatedSection>

        {/* Latest Blogs Section - Now using dynamic data */}
        <AnimatedSection animationType="fadeInUp" delay={0.2}>
          <SectionHeader
            title="Our Latest Blogs"
            subtitle="Tech, Design, LifeStyle, Stories - Read Our Blogs and Change Your Life."
            className="mb-16"
          />
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {latestThreePosts.map((post, index) => (
            <AnimatedSection key={post.slug} animationType="zoomIn" delay={0.4 + (index * 0.1)}>
              <BlogCard post={post} />
            </AnimatedSection>
          ))}
        </div>

        {/* Call to Action to View All Blogs */}
        <AnimatedSection animationType="fadeInUp" delay={0.7}>
          <div className="text-center mt-12">
            <Link href="/blogs" className="px-8 py-3 bg-blue-600 text-white font-bold rounded-full shadow-lg hover:bg-blue-700 transition-colors duration-300">
              View All Blogs &rarr;
            </Link>
          </div>
        </AnimatedSection>

        {/* --- New "Our Latest Stories" Section Included Here --- */}
        {latestStories && latestStories.length > 0 && (
          <AnimatedSection animationType="fadeInUp" delay={0.9}>
            <SectionHeader
              title="Our Latest Stories"
              subtitle="Exciting journeys, mysterious worlds - new stories await you."
              className="mt-24 mb-16"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {latestStories.map((story, index) => (
                <AnimatedSection key={story.id} animationType="zoomIn" delay={1.0 + (index * 0.1)}>
                  <StoryCard story={story} />
                </AnimatedSection>
              ))}
            </div>
            <div className="text-center mt-12">
              <Link href="/stories" className="px-8 py-3 bg-red-600 text-white font-bold rounded-full shadow-lg hover:bg-red-700 transition-colors duration-300">
                View All Stories &rarr;
              </Link>
            </div>
          </AnimatedSection>
        )}
        {/* --- Stories Section Ends Here --- */}


        <AnimatedSection animationType="fadeInUp" delay={1.2}> {/* Delay adjusted */}
          <div className="text-center bg-gray-800 p-12 rounded-xl shadow-2xl mt-24">
            <h3 className="text-4xl font-bold text-white mb-6">Join Our Community!</h3>
            <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
              Subscribe to our newsletter for more Blogs,Stories, updates, and our exclusive content.
            </p>
            <button
              onClick={() => {
                setShowSubscriptionModal(true);
                setSubscriptionMessage(''); // Clear previous messages
              }}
              className="px-10 py-4 bg-gradient-to-r from-pink-500 to-red-600 text-white font-bold text-xl rounded-full shadow-lg hover:from-pink-600 hover:to-red-700 transition-all duration-300 transform hover:scale-105 active:scale-95"
            >
              Subscribe Now
            </button>
          </div>
        </AnimatedSection>
      </div>

      {showSubscriptionModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4"> {/* Overlay added for modal */}
          <div className="bg-white p-8 rounded-lg shadow-xl max-w-md w-full relative">
            <button
              onClick={() => setShowSubscriptionModal(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-2xl"
            >
              &times;
            </button>
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">Subscribe to Our Newsletter</h2>
            {subscriptionMessage ? (
              <div className={`text-center text-lg font-semibold ${subscriptionMessage.includes('Error') ? 'text-red-600' : 'text-green-600'} mb-4`}>
                {subscriptionMessage}
                {subscriptionMessage.includes('You have been subscribed!') && (
                  <p className="text-gray-600 text-base mt-2">Saved</p>
                )}
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-gray-700 text-sm font-bold mb-2">
                    Name:
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-gray-700 text-sm font-bold mb-2">
                    Email:
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-red-600 hover:bg-orange-700 text-white font-bold py-3 px-4 rounded-lg focus:outline-none focus:shadow-outline transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Submitting...' : 'Submit'}
                </button>
              </form>
            )}

            {subscriptionMessage && !subscriptionMessage.includes('Error') && (
                 <button
                    onClick={() => setShowSubscriptionModal(false)}
                    className="mt-4 w-full bg-gray-500 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded-lg focus:outline-none focus:shadow-outline transition-colors duration-300"
                 >
                    Close
                 </button>
            )}
          </div>
        </div>
      )}
    </>
  );
}