'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export function ThemeLogo() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  // Supplied artwork: logo-light.svg is white and logo-dark.svg is black.
  const src =
    mounted && resolvedTheme === 'light'
      ? '/logos/logo-dark.svg'
      : '/logos/logo-light.svg';

  return (
    <motion.span
      initial={{ opacity: 0.45 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="inline-flex"
    >
      <Image
        src={src}
        alt="Maddworld"
        width={820}
        height={450}
        priority
        className="h-8 w-auto object-contain md:h-10"
      />
    </motion.span>
  );
}
