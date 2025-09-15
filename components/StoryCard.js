import Link from 'next/link';
import Image from 'next/image';
import { useRef, useState } from 'react'; // Add useRef and useState

function StoryCard({ story }) {
  const cardRef = useRef(null); // Create a ref for the card element
  const [rotation, setRotation] = useState({ x: 0, y: 0 }); // State to store rotation values

  // Date ko behtar tareeqe se format karen, BlogCard jesa
  const formattedDate = new Date(story.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  // Mouse move event handler for interactive tilt
  const handleMouseMove = (e) => {
    if (!cardRef.current) return;

    const { clientX, clientY } = e;
    const { left, top, width, height } = cardRef.current.getBoundingClientRect();

    // Mouse position relative to the center of the card
    const centerX = left + width / 2;
    const centerY = top + height / 2;

    const mouseX = clientX - centerX;
    const mouseY = clientY - centerY;

    // Calculate rotation angles (tune these values for desired sensitivity)
    const rotateY = (mouseX / width) * 20; // Rotate more on Y-axis
    const rotateX = (mouseY / height) * -20; // Rotate more on X-axis (inverted for natural feel)

    setRotation({ x: rotateX, y: rotateY });
  };

  // Mouse leave event handler to reset tilt
  const handleMouseLeave = () => {
    setRotation({ x: 0, y: 0 });
  };

  return (
    // Outer container for 3D perspective effect and consistent grid height
    <div className="
      perspective-[1500px] // Adds 3D perspective to enable tilt
      group
      relative
      h-full
    ">
      <div
        ref={cardRef} // Card ka reference yahan den
        onMouseMove={handleMouseMove} // Mouse move event listener
        onMouseLeave={handleMouseLeave} // Mouse leave event listener
        style={{
          transform: `translateY(${rotation.x * -0.1}px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) scale(1.02)`, // Mouse ke saath tilt, hafif sa lift aur scale
          transition: 'transform 0.1s ease-out' // Fast transition for responsiveness
        }}
        className="
          relative
          bg-white rounded-3xl shadow-2xl overflow-hidden
          transform-gpu transform-style-3d // Enable GPU acceleration for 3D transforms
          hover:shadow-3xl
          cursor-pointer
          border border-gray-100 dark:border-gray-800
          will-change-transform
          h-full flex flex-col
          z-10 // Card ko z-index den takay glows ke upar rahe
        "
      >
        {/* TOP GLOW/LIGHT EFFECT (dynamic) */}
        <div className="
          absolute -top-12 -left-12 w-48 h-48 bg-purple-400 rounded-full
          filter blur-3xl opacity-0 group-hover:opacity-80
          transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]
          group-hover:translate-x-14 group-hover:translate-y-14
          -z-10
        "></div>

        {/* BOTTOM GLOW/LIGHT EFFECT (dynamic) */}
        <div className="
          absolute -bottom-12 -right-12 w-48 h-48 bg-pink-400 rounded-full
          filter blur-3xl opacity-0 group-hover:opacity-80
          transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]
          group-hover:-translate-x-14 group-hover:-translate-y-14
          -z-10
        "></div>

        {/* --- Card Content --- */}
        {story.image && (
          <div className="relative h-56 w-full overflow-hidden rounded-t-3xl">
            <Image
              src={story.image}
              alt={story.title}
              layout="fill"
              objectFit="cover"
              className="
                transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]
                group-hover:scale-120
                filter grayscale group-hover:grayscale-0
              "
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
          </div>
        )}

        {/* Text Content Area */}
        <div className="
          relative z-20 p-6 md:p-8 flex flex-col justify-between flex-grow
        ">
          <div>
            {/* Category agar ho toh add kar sakte hain, abhi story object mein nahi hai */}
            {story.category && (
              <p className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-2">
                {story.category}
              </p>
            )}
            <h3 className="
              text-2xl font-extrabold text-gray-900 mb-3 leading-tight
              group-hover:text-blue-700 transition-colors duration-300
              [text-shadow:0_2px_4px_rgba(0,0,0,0.1)]
            ">
              <Link href={`/stories/${story.id}`} className="block">
                {story.title}
              </Link>
            </h3>
            <p className="text-sm text-gray-500 mb-4 font-semibold tracking-wide">
              By <span className="text-gray-700 font-bold">{story.author}</span> on <span className="text-gray-700 font-bold">{formattedDate}</span>
            </p>
            <p className="text-base text-gray-700 mb-6 line-clamp-3">
              {story.excerpt}
            </p>
          </div>

          {/* Read More Button */}
          <div className="mt-auto relative z-30"> {/* Button container ko high z-index den */}
            <Link href={`/stories/${story.id}`} className="
              inline-flex items-center justify-center
              px-7 py-2 text-base
              bg-gradient-to-r from-blue-600 to-purple-700 text-white font-bold rounded-full
              shadow-lg hover:shadow-xl
              transform hover:scale-105 hover:-translate-y-1
              transition-all duration-300 ease-in-out
              focus:outline-none focus:ring-4 focus:ring-blue-500 focus:ring-opacity-70
              relative overflow-hidden
              after:content-[''] after:absolute after:inset-0 after:bg-white/20 after:scale-x-0 after:origin-left
              after:transition-transform after:duration-300 after:ease-out
              hover:after:scale-x-100
            ">
              Read More
              <svg className="ml-2 -mr-1 w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd"></path>
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StoryCard;