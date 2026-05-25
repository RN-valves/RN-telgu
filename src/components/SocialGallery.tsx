'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Play } from 'lucide-react';

// Custom Brand Icons following Lucide style
const InstagramIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

const FacebookIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

const YoutubeIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 2-2 103.44 103.44 0 0 1 15 0 2 2 0 0 1 2 2 24.12 24.12 0 0 1 0 10 2 2 0 0 1-2 2 103.44 103.44 0 0 1-15 0 2 2 0 0 1-2-2Z"/><path d="m10 15 5-3-5-3v6Z"/>
  </svg>
);

const LinkedinIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>
  </svg>
);

const socialPosts = [
  {
    platform: 'Instagram',
    icon: InstagramIcon,
    image: 'https://rnvalves.com/uploads/product/715764030-ptmt-faucet-1png.png',
    title: 'New Product Launch',
    link: 'https://instagram.com/rnvalves',
    type: 'Image'
  },
  {
    platform: 'YouTube',
    icon: YoutubeIcon,
    image: 'https://rnvalves.media/Catalogue/categories/1773730022-showers-3png.png',
    title: 'Manufacturing Excellence',
    link: 'https://youtube.com/rnvalves',
    type: 'Video'
  },
  {
    platform: 'LinkedIn',
    icon: LinkedinIcon,
    image: 'https://rnvalves.com/uploads/catalogue/categories/1773730040-cp-faucets-4png.png',
    title: 'Global Partnerships',
    link: 'https://linkedin.com/company/rnvalves',
    type: 'Post'
  },
  {
    platform: 'Facebook',
    icon: FacebookIcon,
    image: 'https://rnvalves.com/uploads/catalogue/categories/1773730135-ball-valves-04png.png',
    title: 'Customer Stories',
    link: 'https://facebook.com/rnvalves',
    type: 'Image'
  },
  {
    platform: 'YouTube Channel',
    icon: YoutubeIcon,
    image: 'https://rnvalves.media/Catalogue/categories/1773730022-showers-3png.png',
    title: 'RN Valves YouTube Channel',
    link: 'https://www.youtube.com/channel/UCpUUF6ZFL88S85IuSsHDRSQ',
    type: 'Channel'
  },
  {
    platform: 'YouTube Shorts',
    icon: YoutubeIcon,
    image: 'https://rnvalves.media/Catalogue/categories/1773730022-showers-3png.png',
    title: 'Featured Short',
    link: 'https://youtube.com/shorts/ur05s5OURbI?si=AR5R3aJ6c4z3i4rA',
    type: 'Video'
  },
  {
    platform: 'Instagram',
    icon: InstagramIcon,
    image: 'https://rnvalves.com/uploads/product/715764030-ptmt-faucet-1png.png',
    title: 'Instagram Page',
    link: 'https://www.instagram.com/rnvalvesandfaucets/',
    type: 'Image'
  },
  {
    platform: 'Facebook Page',
    icon: FacebookIcon,
    image: 'https://rnvalves.com/uploads/catalogue/categories/1773730135-ball-valves-04png.png',
    title: 'Facebook Page',
    link: 'https://www.facebook.com/rnvalvesandfaucets/',
    type: 'Image'
  },
  {
    platform: 'Instagram Reel',
    icon: InstagramIcon,
    image: 'https://rnvalves.com/uploads/product/715764030-ptmt-faucet-1png.png',
    title: 'Reel Highlight',
    link: 'https://www.instagram.com/reel/DYmKS6VIlS4/?igsh=YWU1cDNiZHJzc2Np',
    type: 'Video'
  }
];

const SocialGallery = () => {
  return (
    <section className="py-12 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-8 md:mb-16 gap-4">
          <div className="max-w-2xl">
            <span className="text-sky-500 font-bold tracking-[0.3em] uppercase text-xs mb-4 block">
              Connect With Us
            </span>
            <h2 className="text-2xl md:text-6xl font-bold text-gray-900 mb-3 md:mb-6 font-serif">
              Our <span className="text-sky-500 italic font-light">Digital Footprint</span>
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed">
              Stay updated with our latest innovations, site transformations, and manufacturing milestones across social platforms.
            </p>
          </div>
          <div className="flex gap-4">
            {[InstagramIcon, FacebookIcon, YoutubeIcon, LinkedinIcon].map((Icon, i) => (
              <motion.a
                key={i}
                href="#"
                whileHover={{ scale: 1.1, translateY: -5 }}
                className="w-12 h-12 rounded-full border border-gray-100 flex items-center justify-center text-gray-400 hover:text-sky-500 hover:border-sky-500 transition-all duration-300"
              >
                <Icon size={20} />
              </motion.a>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
          {socialPosts.map((post, idx) => {
            const Icon = post.icon;
            return (
              <motion.a
                key={idx}
                href={post.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group relative h-[16rem] md:h-[30rem] rounded-2xl md:rounded-[2.5rem] overflow-hidden bg-gray-100 block"
              >
                {/* Background Image */}
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url('${post.image}')` }}
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

                {/* Content */}
                <div className="absolute inset-0 p-5 md:p-10 flex flex-col justify-between z-10">
                  <div className="flex justify-between items-start">
                    <div className="w-9 h-9 md:w-12 md:h-12 bg-white/10 backdrop-blur-md rounded-xl md:rounded-2xl flex items-center justify-center text-white border border-white/20">
                      <Icon size={18} />
                    </div>
                    <motion.div 
                      whileHover={{ scale: 1.1 }}
                      className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    >
                      <ExternalLink size={16} />
                    </motion.div>
                  </div>

                  <div>
                    <span className="text-sky-400 text-xs font-bold uppercase tracking-widest mb-2 block">
                      {post.platform} {post.type === 'Video' && '• Video'}
                    </span>
                    <h3 className="text-base md:text-2xl font-bold text-white leading-tight">
                      {post.title}
                    </h3>
                  </div>
                </div>

                {/* Video Play Indicator */}
                {post.type === 'Video' && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-20 h-20 bg-sky-500/80 backdrop-blur-sm rounded-full flex items-center justify-center text-white scale-90 group-hover:scale-100 transition-transform duration-500 shadow-2xl">
                      <Play fill="currentColor" size={32} className="ml-1" />
                    </div>
                  </div>
                )}
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SocialGallery;
