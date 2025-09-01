'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import { FaWhatsapp, FaInstagram, FaFacebook } from 'react-icons/fa';
import Image from 'next/image';

// --- This single file contains ALL the components needed ---
// --- Helper: Social Sidebar Component ---
const SocialSidebar = () => {
  const socialLinks = {
    whatsapp: 'https://wa.me/917217832613',
    instagram: 'https://www.instagram.com/eleviquecreations',
    facebook: 'https://www.facebook.com/profile.php?id=61572559022754',
  };
  const iconVariants = { hover: { scale: 1.2, color: '#39ffd5' }, tap: { scale: 0.9 } };
  return (
    <motion.div
      className="hidden lg:flex flex-col gap-6 fixed top-1/2 -translate-y-1/2 left-4 z-50"
      initial={{ x: -100, opacity: 0 }} animate={{ x: 0, opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.5 }}
    >
      <motion.a href={socialLinks.whatsapp} target="_blank" rel="noopener noreferrer" variants={iconVariants} whileHover="hover" whileTap="tap">
        <FaWhatsapp className="text-2xl text-gray-400 transition-colors" />
      </motion.a>
      <motion.a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" variants={iconVariants} whileHover="hover" whileTap="tap">
        <FaInstagram className="text-2xl text-gray-400 transition-colors" />
      </motion.a>
      <motion.a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer" variants={iconVariants} whileHover="hover" whileTap="tap">
        <FaFacebook className="text-2xl text-gray-400 transition-colors" />
      </motion.a>
    </motion.div>
  );
};

// --- Helper: Header Component ---
const Header = () => (
  <header className="py-6 px-4 md:px-8">
    <div className="max-w-6xl mx-auto">
      <Image src="/elevique-logo.png" alt="Elevique Logo" width={180} height={50} priority />
    </div>
  </header>
);

// --- TypeScript Interfaces ---
interface AcfFields { package_id: string; subtitle: string; features: string; suitable_for: string; process: string; portfolio_videos: string; whatsapp_link: string; }
interface PackagePost { id: number; title: { rendered: string }; acf: AcfFields; }

// --- Main Page Component ---
export default function EleviqueWebsite() {
  const [packages, setPackages] = useState<PackagePost[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function getPackages() {
      try {
        const response = await fetch("https://www.elevique.in/wp-json/wp/v2/package?acf_format=standard");
        if (!response.ok) { throw new Error(`HTTP error! status: ${response.status}`); }
        const data = await response.json();
        setPackages(data);
      } catch (error) {
        console.error("Failed to fetch packages:", error);
      } finally {
        setIsLoading(false);
      }
    }
    getPackages();
  }, []);

  const selectedPackage = packages.find(p => p.acf.package_id === selectedId);

  // --- Helper Components (Defined Inside the Main Component) ---
  const PackageCard = ({ pkg, index, onSelect }: { pkg: PackagePost; index: number; onSelect: () => void; }) => (
    <motion.div layoutId={`card-${pkg.acf.package_id}`} onClick={onSelect} className="cursor-pointer group flex flex-col h-full text-left border border-white/10 rounded-3xl p-6 bg-gray-800/30 backdrop-blur-sm shadow-lg hover:shadow-[#39ffd5]/10 hover:-translate-y-2 transition-all duration-300" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 + index * 0.1 }}>
      <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#39ffd5] rounded-3xl transition-all duration-300 -z-10 scale-[1.03] opacity-0 group-hover:opacity-100"/>
      <p className="text-center text-[#39ffd5] font-black text-3xl tracking-wider m-0">{pkg.title.rendered}</p>
      <p className="text-center text-white/60 text-sm mt-1 mb-3">{pkg.acf.subtitle}</p>
      <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent my-2" />
      <div className="flex-1 prose prose-sm prose-invert text-white/80 text-left py-4">
        <div dangerouslySetInnerHTML={{ __html: pkg.acf.features }} />
      </div>
      <motion.div className="mt-auto w-full bg-white/5 text-white text-center font-bold py-3 px-4 rounded-xl border border-white/20 transition-colors duration-300 group-hover:bg-[#39ffd5] group-hover:text-black">Explore Details</motion.div>
    </motion.div>
  );

  const DetailsPanel = ({ pkg, onClose }: { pkg: PackagePost; onClose: () => void; }) => {
    const videoUrls = pkg.acf.portfolio_videos.split('\n').filter(url => url.trim() !== '');
    return (
      <motion.div className="fixed inset-0 bg-black/50 backdrop-blur-xl flex items-center justify-center z-50 p-4" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        <motion.div layoutId={`card-${pkg.acf.package_id}`} className="w-full max-w-5xl max-h-[90vh] overflow-y-auto text-left border border-[#39ffd5]/50 rounded-3xl p-8 bg-gray-900/80 shadow-2xl shadow-[#39ffd5]/10 relative" onClick={(e) => e.stopPropagation()} transition={{ type: "spring", stiffness: 300, damping: 30 }}>
          <button onClick={onClose} className="absolute top-4 right-4 text-3xl text-white/50 hover:text-white transition-colors">&times;</button>
          <h2 className="text-3xl font-bold text-[#39ffd5] mb-2">{pkg.title.rendered} — Details</h2>
          <div className="h-px bg-gradient-to-r from-transparent via-[#39ffd5]/30 to-transparent my-4" />
          <div className="grid lg:grid-cols-2 gap-8 mt-4">
              <div>
                <h3 className="text-lg font-bold text-[#90fbe4] mb-3">Suitable For</h3>
                <p className="text-white/80 mb-6">{pkg.acf.suitable_for}</p>
                <h3 className="text-lg font-bold text-[#90fbe4] mb-3">The Process</h3>
                <div className="prose prose-sm prose-invert text-white/80" dangerouslySetInnerHTML={{ __html: pkg.acf.process }} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#90fbe4] mb-3">Portfolio</h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {videoUrls.map((url, i) => ( <div key={i} className="aspect-video relative rounded-lg overflow-hidden bg-black/50 border border-white/10"><iframe src={url} title={`Sample ${i + 1}`} allowFullScreen className="absolute inset-0 w-full h-full border-0"></iframe></div> ))}
                </div>
              </div>
          </div>
          <a href={pkg.acf.whatsapp_link} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-3 w-full justify-center md:w-auto bg-[#39ffd5] text-black font-bold py-3 px-6 rounded-lg transition-transform hover:scale-105 shadow-lg shadow-[#39ffd5]/30"><FaWhatsapp className="text-xl"/> Consult Now</a>
        </motion.div>
      </motion.div>
    );
  };

  // --- The Main Render ---
  return (
    <>
      <div className="animated-gradient-background min-h-screen">
        <Header />
        <SocialSidebar />

        <main className="px-4 pb-24">
          <div className="max-w-6xl mx-auto relative z-10 text-center">
            {isLoading ? (
              <div className="min-h-screen flex items-center justify-center text-white">Loading Elevique AI...</div>
            ) : (
              <>
                <motion.h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4 text-white" initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: "easeOut" }}>
                  AI-Powered Packages
                </motion.h1>
                <motion.p className="max-w-2xl mx-auto text-lg text-gray-400 mb-16" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}>
                  Cutting-edge solutions designed to elevate your brand, powered by AI.
                </motion.p>
                <LayoutGroup>
                  <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {packages.map((pkg, index) => ( <PackageCard key={pkg.id} pkg={pkg} index={index} onSelect={() => setSelectedId(pkg.acf.package_id)} /> ))}
                  </motion.div>
                  <AnimatePresence>{selectedPackage && <DetailsPanel pkg={selectedPackage} onClose={() => setSelectedId(null)} />}</AnimatePresence>
                </LayoutGroup>
              </>
            )}
          </div>
        </main>
      </div>
    </>
  );
}
