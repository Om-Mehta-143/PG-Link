import React, { useState, useEffect } from 'react';

// --- SVG GRADIENT & ICONS ---

const SvgDefs: React.FC = () => (
  <svg width="0" height="0" style={{ position: 'absolute' }}>
    <defs>
      <linearGradient id="icon-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#60a5fa" />
        <stop offset="50%" stopColor="#a855f7" />
        <stop offset="100%" stopColor="#ec4899" />
      </linearGradient>
    </defs>
  </svg>
);

const Icon = ({ path }: { path: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mb-4" fill="none" viewBox="0 0 24 24" stroke="url(#icon-gradient)" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d={path} />
  </svg>
);

const VerifiedIcon = () => <Icon path="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />;
const SearchIcon = () => <Icon path="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />;
const ReviewsIcon = () => <Icon path="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />;

// --- UI COMPONENTS ---

const Header: React.FC = () => (
  <header className="fixed top-0 left-0 right-0 z-50 bg-black/50 backdrop-blur-sm">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center h-20">
        <h1 className="text-2xl font-bold text-white">
          PG <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 text-transparent bg-clip-text">Link</span>
        </h1>
        <a 
          href="https://forms.gle/pxqvdN5wtoYtfVKb9"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:inline-block bg-slate-800 hover:bg-slate-700 text-purple-400 font-semibold py-2 px-4 rounded-lg transition-colors"
        >
          Join Waitlist
        </a>
      </div>
    </div>
  </header>
);


const Hero: React.FC = () => {
    const animatedHeadlines = [
        { part1: "Your Dream Dorm", part2: "Awaits." },
        { part1: "Student Housing,", part2: "Simplified." },
        { part1: "Find Your Perfect", part2: "PG/Hostel." },
    ];

    const [headlineIndex, setHeadlineIndex] = useState(0);
    const [isFading, setIsFading] = useState(false);

    useEffect(() => {
        const interval = setInterval(() => {
            setIsFading(true);
            setTimeout(() => {
                setHeadlineIndex((prevIndex) => (prevIndex + 1) % animatedHeadlines.length);
                setIsFading(false);
            }, 500); 
        }, 4000); 

        return () => clearInterval(interval);
    }, []);

    return (
        <section id="waitlist" className="relative text-center pt-40 pb-20 px-4 sm:px-6 lg:px-8 min-h-[70vh] flex flex-col items-center justify-center">
            <div className="max-w-4xl mx-auto">
                <h2 className={`text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight transition-opacity duration-500 ${isFading ? 'opacity-0' : 'opacity-100'}`}>
                    {animatedHeadlines[headlineIndex].part1} <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 text-transparent bg-clip-text">{animatedHeadlines[headlineIndex].part2}</span>
                </h2>
                <p className="mt-6 max-w-2xl mx-auto text-lg text-slate-400">
                    Stop the endless scrolling and say goodbye to untrustworthy listings. PG Link is your new, simplified way to discover the ideal student accommodation.
                </p>
                <div className="mt-10">
                    <a
                        href="https://forms.gle/pxqvdN5wtoYtfVKb9"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block bg-gradient-to-r from-blue-500 via-purple-600 to-pink-600 hover:from-blue-600 hover:via-purple-700 hover:to-pink-700 text-white font-bold text-lg py-4 px-8 rounded-lg transition-all duration-300 ease-in-out transform hover:scale-105 shadow-lg shadow-purple-500/20 hover:shadow-xl hover:shadow-purple-500/40"
                    >
                        Join the Waitlist
                    </a>
                </div>
            </div>
        </section>
    );
};

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
  <div className="bg-slate-800/50 p-8 rounded-2xl border border-slate-700 backdrop-blur-sm transition-all duration-300 hover:border-purple-500/50 hover:shadow-2xl hover:shadow-purple-500/10">
    {icon}
    <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
    <p className="text-slate-400 leading-relaxed">{children}</p>
  </div>
);

const Features: React.FC = () => (
  <section className="py-20 px-4 sm:px-6 lg:px-8">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-extrabold text-white sm:text-4xl">Why PG Link?</h2>
        <p className="mt-4 text-lg text-slate-400">A search experience designed for students.</p>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        <FeatureCard icon={<VerifiedIcon />} title="Verified Listings">
          Say goodbye to fake photos and scams. Every single listing is personally verified by our team for your peace of mind.
        </FeatureCard>
        <FeatureCard icon={<SearchIcon />} title="Advanced Search & Filters">
          Filter by price, location, amenities, food options, and even house rules. Find exactly what you need in seconds.
        </FeatureCard>
        <FeatureCard icon={<ReviewsIcon />} title="Honest Student Reviews">
          Get the real scoop before you commit. Read authentic, uncensored reviews from fellow students and alumni.
        </FeatureCard>
      </div>
    </div>
  </section>
);

const HowItWorks: React.FC = () => (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-extrabold text-white sm:text-4xl">How It Works</h2>
                <p className="mt-4 text-lg text-slate-400">Finding your next home in 3 simple steps.</p>
            </div>
            <div className="relative">
                {/* Dotted line for desktop */}
                <div className="hidden md:block absolute top-5 left-0 w-full h-0.5 bg-slate-700">
                    <div className="absolute top-1/2 left-1/2 w-full h-px border-t-2 border-dashed border-slate-600 -translate-y-1/2"></div>
                </div>
                <div className="grid md:grid-cols-3 gap-12 relative">
                    <div className="text-center">
                        <div className="relative mb-4">
                           <div className="w-12 h-12 bg-slate-800 border-2 border-purple-500 rounded-full mx-auto flex items-center justify-center font-bold text-xl">
                                <span className="bg-gradient-to-r from-blue-400 to-pink-500 text-transparent bg-clip-text">1</span>
                           </div>
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">Search & Discover</h3>
                        <p className="text-slate-400">Use our powerful filters to browse verified PGs and Hostels in your desired college area.</p>
                    </div>
                    <div className="text-center">
                        <div className="relative mb-4">
                           <div className="w-12 h-12 bg-slate-800 border-2 border-purple-500 rounded-full mx-auto flex items-center justify-center font-bold text-xl">
                                <span className="bg-gradient-to-r from-blue-400 to-pink-500 text-transparent bg-clip-text">2</span>
                           </div>
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">Compare & Review</h3>
                        <p className="text-slate-400">Compare your shortlisted options, view photos, and read genuine reviews from other students.</p>
                    </div>
                    <div className="text-center">
                        <div className="relative mb-4">
                           <div className="w-12 h-12 bg-slate-800 border-2 border-purple-500 rounded-full mx-auto flex items-center justify-center font-bold text-xl">
                                <span className="bg-gradient-to-r from-blue-400 to-pink-500 text-transparent bg-clip-text">3</span>
                           </div>
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">Connect & Finalize</h3>
                        <p className="text-slate-400">Directly connect with property owners to schedule a visit and finalize your new home.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
);

const Footer: React.FC = () => (
  <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t border-slate-800">
    <div className="max-w-7xl mx-auto flex justify-center text-slate-500">
      <p>&copy; {new Date().getFullYear()} PG Link. All rights reserved.</p>
    </div>
  </footer>
);

// --- MAIN APP COMPONENT ---

const App: React.FC = () => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <div className={`min-h-screen bg-black text-slate-200 transition-opacity duration-1000 ease-in ${isMounted ? 'opacity-100' : 'opacity-0'}`}>
      <SvgDefs />
      <div className="fixed top-0 left-0 w-full h-full -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.05),_transparent_60%)]"></div>
        <div className="absolute bottom-0 left-[-20%] right-[-20%] top-[20%] h-[500px] w-[1000px] rounded-full bg-[radial-gradient(circle_farthest-side,rgba(255,255,255,0.08),rgba(255,255,255,0))]"></div>
      </div>
      
      <Header />
      
      <main>
        <Hero />
        <Features />
        <HowItWorks />
      </main>
      
      <Footer />
      
    </div>
  );
};

export default App;
