'use client';

import { useState } from 'react';
import { useLenis } from '@/hooks/useLenis';
import CustomCursor from './CustomCursor';
import LoadingScreen from './LoadingScreen';
import ScrollProgress from './ScrollProgress';
import Navbar from './Navbar';
import Footer from './Footer';

export default function RootProviders({ children }: { children: React.ReactNode }) {
  const [isLoaded, setIsLoaded] = useState(false);
  
  // Initialize smooth scrolling
  useLenis();

  return (
    <>
      <LoadingScreen onComplete={() => setIsLoaded(true)} />
      <CustomCursor />
      
      <div 
        className="relative flex flex-col min-h-screen"
        style={{ opacity: isLoaded ? 1 : 0, transition: 'opacity 0.6s ease-in-out' }}
      >
        <ScrollProgress />
        <Navbar />
        <main className="flex-grow w-full">
          {children}
        </main>
        <Footer />
      </div>
    </>
  );
}
