export default function HireMePage() {
    return (
        <>
            <header className="relative overflow-hidden rounded-bl-[50px] rounded-br-[50px] bg-gradient-to-br from-primary to-secondary py-20 mt-15 mb-5 text-center text-white md:py-32">
                {/* Pseudo-element ::before ke liye div */}
                <div className="absolute left-[-50%] top-[-50%] h-[200%] w-[200%] rotate-45 bg-white/10 z-0"></div>
                <div className="container relative z-10 mx-auto px-5 ">
                    <h1 className="font-montserrat mb-3 text-4xl font-bold md:text-6xl">Let's Co-Create Brilliance!</h1>
                    <p className="mx-auto max-w-2xl text-lg font-light md:text-xl">Your Vision, My Expertise – Unlocking Limitless Possibilities.</p>
                </div>
            </header>

            <main>
                <section className="container relative z-20 mx-auto -mt-16 rounded-xl bg-card-background px-5 py-20 text-center shadow-light md:-mt-20 md:py-24">
                    <h2 className="font-montserrat mb-6 text-3xl font-bold text-primary md:text-5xl">Ready to Elevate Your Digital Presence?</h2>
                    <p className="mx-auto mb-10 max-w-3xl text-lg text-text-light md:text-xl">
                        In a rapidly evolving digital world, standing out requires more than just good ideas—it demands exceptional execution. I bring a potent blend of creativity, technical mastery, and strategic insight to every project, ensuring your objectives are not just met, but exceeded. If you're looking for a partner who transforms concepts into compelling realities, you've arrived at the right destination.
                    </p>
                    <a href="#services" className="btn-primary inline-block rounded-full bg-primary px-8 py-4 text-lg font-semibold text-white shadow-btn-primary transition-all duration-300 ease-in-out hover:bg-secondary hover:translate-y-[-3px] hover:shadow-btn-primary-hover">Discover How I Can Help</a>
                </section>

                <section id="services" className="bg-background-dark py-20 text-center md:py-24">
                    <div className="container mx-auto px-5">
                        <h2 className="font-montserrat relative mb-16 inline-block text-3xl font-bold text-text-dark md:text-5xl">
                            Why Collaborate With Me?
                            {/* Pseudo-element ::after ke liye div */}
                            <div className="absolute -bottom-4 left-1/2 h-1 w-20 -translate-x-1/2 rounded-sm bg-primary"></div>
                        </h2>
                        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
                            <div className="service-card flex flex-col justify-between rounded-xl border-b-4 border-primary bg-card-background p-10 text-left shadow-light transition-all duration-300 ease-in-out hover:translate-y-[-10px] hover:border-secondary hover:shadow-hover">
                                <i className="fas fa-video mx-auto mb-6 block text-5xl text-primary"></i>
                                <h3 className="font-montserrat mb-4 text-center text-2xl font-semibold text-text-dark md:text-3xl">Masterful Video Editing</h3>
                                <p className="mb-6 flex-grow text-lg text-text-light">
                                    Captivate your audience with dynamic, professional-grade video content. From raw footage to a polished cinematic masterpiece, I specialize in crafting engaging narratives, seamless transitions, and impactful visuals that resonate deeply, boost your brand story, and drive unprecedented engagement. Let's turn your vision into a viral sensation.
                                </p>
                                <a href="#contact" className="btn-secondary mx-auto mt-auto inline-block rounded-full bg-secondary px-6 py-3 text-base font-semibold text-white shadow-btn-secondary transition-all duration-300 ease-in-out hover:bg-primary hover:translate-y-[-2px]">Get a Video Quote</a>
                            </div>

                            <div className="service-card flex flex-col justify-between rounded-xl border-b-4 border-primary bg-card-background p-10 text-left shadow-light transition-all duration-300 ease-in-out hover:translate-y-[-10px] hover:border-secondary hover:shadow-hover">
                                <i className="fas fa-globe mx-auto mb-6 block text-5xl text-primary"></i>
                                <h3>Stunning Custom Website Development</h3>
                                <p className="mb-6 flex-grow text-lg text-text-light">
                                    Impressed by the intuitive design and seamless functionality of the site you're currently experiencing? Imagine that same level of bespoke quality, responsiveness, and aesthetic appeal applied directly to YOUR brand. I build high-performance, user-centric websites that don't just look incredible, but also convert visitors into loyal customers.
                                </p>
                                <a href="#contact" className="btn-secondary mx-auto mt-auto inline-block rounded-full bg-secondary px-6 py-3 text-base font-semibold text-white shadow-btn-secondary transition-all duration-300 ease-in-out hover:bg-primary hover:translate-y-[-2px]">Build Your Dream Site</a>
                            </div>

                            <div className="service-card flex flex-col justify-between rounded-xl border-b-4 border-primary bg-card-background p-10 text-left shadow-light transition-all duration-300 ease-in-out hover:translate-y-[-10px] hover:border-secondary hover:shadow-hover">
                                <i className="fas fa-bullhorn mx-auto mb-6 block text-5xl text-primary"></i>
                                <h3>Strategic Blog Product Publicity</h3>
                                <p className="mb-6 flex-grow text-lg text-text-light">
                                    Gain authentic, high-impact exposure for your products to a highly engaged and curated audience. My blog isn't just a platform; it's a community built on trust. Partner with me for strategic product features, honest reviews, and sponsored content that genuinely highlights your offerings and drives meaningful interest and sales.
                                </p>
                                <a href="#contact" className="btn-secondary mx-auto mt-auto inline-block rounded-full bg-secondary px-6 py-3 text-base font-semibold text-white shadow-btn-secondary transition-all duration-300 ease-in-out hover:bg-primary hover:translate-y-[-2px]">Promote Your Product</a>
                            </div>
                        </div>
                    </div>
                </section>

                <section id="contact" className="relative -mt-12 rounded-tl-[50px] rounded-tr-[50px] bg-gradient-to-br from-secondary to-primary py-24 text-center text-white md:-mt-20 md:py-32">
                    <div className="container mx-auto px-5">
                        <h2 className="font-montserrat mb-5 text-4xl font-bold md:text-5xl">Ready to Start Your Next Breakthrough Project?</h2>
                        <p className="mx-auto mb-10 max-w-3xl text-xl font-light md:text-2xl">
                            Your biggest ideas deserve an equally ambitious partner. Let's connect, brainstorm, and transform your goals into tangible successes. Don't wait to make an impact – the future of your brand starts with a single conversation.
                        </p>
                        {/* YAHAN BADLAV KIYA GAYA HAI */}
                        <a 
                            href="https://ig.me/m/nidashah001" // Apne Instagram Username se replace karein
                            target="_blank" // Nayi tab mein kholne ke liye
                            rel="noopener noreferrer" // Security ke liye
                            className="btn-cta inline-block rounded-full bg-white px-10 py-5 text-black text-xl font-bold text-primary shadow-cta-btn transition-all duration-300 ease-in-out hover:bg-background-dark hover:text-secondary hover:translate-y-[-5px] hover:scale-102 hover:shadow-cta-btn-hover">
                           Message us
                        </a>
                    </div>
                    <div className="pt-8"><h1 className="text-3xl text-white items-center justify-center">We will Reply You Soon..</h1></div>
                    <div className="pt-8"><h1 className=" text-white bold items-center justify-center">Payment method  Easy Pesa</h1></div>
                </section>
                
            </main>
            

            <footer className="relative z-10 -mt-12 bg-text-dark py-8 text-center text-sm text-white md:-mt-16 md:py-10">
                <div className="container mx-auto px-5">
                    <p className="mb-3">&copy; 2025 [Logic-World]. All rights reserved.</p>
                    <p>Connect with me: <a href="nidashanida001@gmail.com" className="text-secondary transition-colors duration-300 hover:text-primary">nidashanida001@gmail.com</a></p>
                </div>
            </footer>
        </>
    );
}