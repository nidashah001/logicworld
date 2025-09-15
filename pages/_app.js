// _app.js

import "@/styles/globals.css";
import { useRouter } from 'next/router';
import Navbar from "@/components/Navbar";
import BlurText from "@/components/BlurText";
import Footer from "@/components/Footer";



export default function App({ Component, pageProps }) {
  const router = useRouter();

  const items = [
    { label: "Home", href: "/" },
    { label: "About-Us", href: "/about" },
    { label: "Contact-Us", href: "/contact" },
    { label: "Blogs/Articles", href: "/blogs" },
    { label: "Stories", href: "/stories" },


    { label: "Hire me", href: "/hireme" },
  ];

  const handleAnimationComplete = () => {
    console.log('Blur Text Animation completed!');
  };

  const isHomePage = router.pathname === '/';


  return (

    <><div className="min-h-screen bg-gray-900 flex items-center justify-center flex-col p-10">

      <Navbar items={items} initialActiveIndex={0} className="pb-10" />

      <main>

        {isHomePage && (
          <>
            <BlurText
              text="A Good Reader Is a Good leader..."
              delay={150}
              animateBy="words"
              direction="top"
              onAnimationComplete={handleAnimationComplete}
              className="text-6xl mb-8 py-10 items-center justify-center " />


          </>

        )}


        
          <Component {...pageProps} />
        
      </main>

      <Footer />

    </div>
      <style jsx global>{`
            @keyframes gradient-text {
              0% { background-position: 0% 50%; }
              50% { background-position: 100% 50%; }
              100% { background-position: 0% 50%; }
            }
            .animate-gradient-text {
              background-size: 200% auto;
              animation: gradient-text 3s ease infinite;
            }
            /* Page transitions (if actively used with a transition library) */
            .page-transition-enter {
              opacity: 0;
              transform: translateY(20px);
            }
            .page-transition-enter-active {
              opacity: 1;
              transform: translateY(0);
              transition: opacity 300ms ease-out, transform 300ms ease-out;
            }
            .page-transition-exit {
              opacity: 1;
              transform: translateY(0);
            }
            .page-transition-exit-active {
              opacity: 0;
              transform: translateY(-20px);
              transition: opacity 300ms ease-in, transform 300ms ease-in;
            }
            /* Basic CSS Reset - ensures no default browser margins/paddings */
            body, html {
              margin: 0;
              padding: 0;
              box-sizing: border-box; /* Ensures padding/border are included in element's total width/height */
            }
          `}</style></>



  );
}