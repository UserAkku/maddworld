'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import VideoPlayer from '@/components/ui/VideoPlayer';
import { useCursorStore } from '@/store/useCursorStore';

const PLACEHOLDER_VIDEOS = [
  { id: 'v1', title: 'Brand Campaign 2024', category: 'MARKETING', duration: '2:45', src: '' },
  { id: 'v2', title: 'Product Launch Trailer', category: 'DEVELOPMENT', duration: '1:30', src: '' },
];

export default function VideoShowcase() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const { setCursorType } = useCursorStore();

  return (
    <section className="w-full bg-black py-24 md:py-32">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
        
        <div className="flex flex-col mb-16">
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-white uppercase mb-4">
            Case Studies & Brands
          </h2>
          <p className="font-body text-g3 text-sm">
            Videos coming soon for ongoing projects
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-g1 border border-g1">
          {PLACEHOLDER_VIDEOS.map((video, i) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.7, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="bg-black"
            >
              <div 
                className="relative w-full aspect-video bg-[#111] overflow-hidden group cursor-pointer"
                onClick={() => video.src && setActiveVideo(video.src)}
                onMouseEnter={() => setCursorType(video.src ? 'hover' : 'default')}
                onMouseLeave={() => setCursorType('default')}
              >
                {/* Background Decoration */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#1a1a1a] to-[#111] opacity-50 group-hover:scale-105 transition-transform duration-700 ease-out" />
                
                {/* Top Right Duration Badge */}
                <div className="absolute top-6 right-6 font-body text-xs text-white tracking-widest border border-white/20 bg-black/40 backdrop-blur-md px-3 py-1">
                  {video.duration}
                </div>

                {/* Center Play Button or Coming Soon */}
                <div className="absolute inset-0 flex items-center justify-center z-10">
                  {video.src ? (
                    <div className="w-16 h-16 rounded-full border border-white/40 bg-black/40 backdrop-blur-md flex items-center justify-center group-hover:scale-110 group-hover:border-white transition-all duration-300">
                      <Play className="text-white ml-1" fill="white" size={24} />
                    </div>
                  ) : (
                    <div className="flex flex-col items-center">
                      <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center mb-4">
                        <Play className="text-white/30 ml-1" fill="currentColor" size={24} />
                      </div>
                      <span className="font-body text-xs text-g3 tracking-[0.3em] uppercase">Coming Soon</span>
                    </div>
                  )}
                </div>

                {/* Bottom Info */}
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 to-transparent">
                  <div className="font-body text-[10px] text-g3 tracking-widest uppercase mb-2">
                    {video.category}
                  </div>
                  <h3 className="font-heading text-xl md:text-2xl text-white font-bold group-hover:text-g4 transition-colors">
                    {video.title}
                  </h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {activeVideo && (
        <VideoPlayer 
          src={activeVideo} 
          onClose={() => setActiveVideo(null)} 
        />
      )}
    </section>
  );
}
