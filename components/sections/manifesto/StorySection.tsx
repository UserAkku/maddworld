'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function StorySection() {
  return (
    <section className="w-full bg-black py-24 md:py-32 lg:py-48 border-b border-g1">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-[60%_40%] gap-16 lg:gap-20">
        
        {/* Left: Text Content */}
        <div className="flex flex-col">
          <h2 className="font-heading text-sm tracking-[0.3em] text-g3 uppercase mb-12">
            Our Story
          </h2>

          <div className="flex flex-col gap-8 font-body text-base md:text-lg lg:text-xl text-g4 leading-relaxed max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              Maddworld was founded with one conviction: Quality gets attention, but uniqueness creates demand. We saw too many brands blending into the crowd with the same strategies, the same messaging, and the same ideas.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              We set out to help businesses build something more meaningful - brands with a distinct identity, a clear purpose, and a lasting impact. Today, we partner with ambitious organizations to transform ideas into growth through strategy, creativity, and technology.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              We&apos;re not here to follow trends. We&apos;re here to help create what&apos;s next.
            </motion.p>
          </div>
        </div>

        {/* Right: Visual Image */}
        <div className="w-full h-full min-h-[400px] relative overflow-hidden flex items-center justify-center group bg-black">
          <Image
            src="/portfolio/images/storyimg.jpg"
            alt="Our Story"
            fill
            className="object-contain transition-transform duration-700 group-hover:scale-[1.02]"
            sizes="(max-width: 768px) 100vw, 40vw"
            priority
          />
        </div>

      </div>
    </section>
  );
}
