'use client';

import React, { useEffect, useRef } from 'react';

interface ParticleTextProps {
  text: string;
}

class Particle {
  x: number;
  y: number;
  tx: number;
  ty: number;
  size: number;
  density: number;

  constructor(x: number, y: number, canvasWidth: number, canvasHeight: number) {
    // Start particles scattered across the screen
    this.x = Math.random() * canvasWidth;
    this.y = Math.random() * canvasHeight;
    this.tx = x;
    this.ty = y;
    this.size = window.innerWidth < 768 ? 1 : 1.5;
    this.density = (Math.random() * 30) + 5;
  }

  update(mouse: { x: number; y: number; radius: number }) {
    let dx = mouse.x - this.x;
    let dy = mouse.y - this.y;
    let distance = Math.sqrt(dx * dx + dy * dy);
    
    // Mouse repel effect
    if (distance < mouse.radius) {
      let forceDirectionX = dx / distance;
      let forceDirectionY = dy / distance;
      let force = (mouse.radius - distance) / mouse.radius;
      let directionX = forceDirectionX * force * this.density;
      let directionY = forceDirectionY * force * this.density;
      this.x -= directionX;
      this.y -= directionY;
    } else {
      // Return to target with spring effect (faster for smooth UX on low FPS)
      if (this.x !== this.tx) {
        let dx = this.x - this.tx;
        this.x -= dx / 12;
      }
      if (this.y !== this.ty) {
        let dy = this.y - this.ty;
        this.y -= dy / 12;
      }
    }
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.closePath();
    ctx.fill();
  }
}

export default function ParticleText({ text }: ParticleTextProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animationRef = useRef<number | undefined>(undefined);
  const mouseRef = useRef({ x: -1000, y: -1000, radius: 100 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const getTextCoordinates = (currentText: string) => {
      const offscreen = document.createElement('canvas');
      offscreen.width = canvas.width;
      offscreen.height = canvas.height;
      const offCtx = offscreen.getContext('2d');
      if (!offCtx) return [];

      const isMobile = window.innerWidth < 768;
      let fontSize = isMobile ? 80 : 160; 
      const lines = currentText.split('\n');

      // Set initial font to measure
      offCtx.font = `400 ${fontSize}px "Bebas Neue", "Space Grotesk", sans-serif`;
      
      // Accurately measure the maximum line width
      let maxTextWidth = 0;
      for (const line of lines) {
        const metrics = offCtx.measureText(line);
        if (metrics.width > maxTextWidth) maxTextWidth = metrics.width;
      }
      
      // We want text width to be max 80% of screen width to ensure safe padding
      const targetMaxWidth = canvas.width * 0.8;
      if (maxTextWidth > targetMaxWidth) {
        // Scale down the font size proportionally
        fontSize = Math.floor(fontSize * (targetMaxWidth / maxTextWidth));
        offCtx.font = `400 ${fontSize}px "Bebas Neue", "Space Grotesk", sans-serif`;
      }
      offCtx.fillStyle = 'white';
      offCtx.strokeStyle = 'white';
      // Add extra thickness to the font by stroking it
      offCtx.lineWidth = isMobile ? 2 : 4;
      offCtx.textAlign = 'center';
      offCtx.textBaseline = 'middle';
      const lineHeight = fontSize * 1.1;
      // Shift text up slightly to center perfectly
      const startY = (offscreen.height / 2) - ((lines.length - 1) * lineHeight / 2);

      lines.forEach((line, index) => {
        const y = startY + index * lineHeight;
        offCtx.fillText(line, offscreen.width / 2, y);
        offCtx.strokeText(line, offscreen.width / 2, y); // Stroke to make it thicker
      });

      const textCoordinates = offCtx.getImageData(0, 0, offscreen.width, offscreen.height);
      const coords: {x: number, y: number}[] = [];
      const gap = isMobile ? 3 : 5; // Denser on mobile to maintain text thickness

      for (let y = 0; y < textCoordinates.height; y += gap) {
        for (let x = 0; x < textCoordinates.width; x += gap) {
          const index = (y * 4 * textCoordinates.width) + (x * 4) + 3;
          if (textCoordinates.data[index] > 128) {
            coords.push({ x, y });
          }
        }
      }
      return coords;
    };

    const updateParticlesForText = (newText: string) => {
      const targetCoords = getTextCoordinates(newText);
      const currentParticles = particlesRef.current;
      const newParticles: Particle[] = [];
      
      targetCoords.forEach((coord, i) => {
        if (i < currentParticles.length) {
          // Reuse existing particle
          const p = currentParticles[i];
          
          // Scatter only ~20% of particles from surroundings for the visual effect
          // The rest will smoothly morph from their current position to form the text faster
          if (Math.random() < 0.2) {
            p.x = Math.random() * canvas.width;
            p.y = Math.random() * canvas.height;
          }
          
          p.tx = coord.x;
          p.ty = coord.y;
          newParticles.push(p);
        } else {
          // Spawn new particle
          newParticles.push(new Particle(coord.x, coord.y, canvas.width, canvas.height));
        }
      });

      particlesRef.current = newParticles;
    };

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      updateParticlesForText(text);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = e.clientX - rect.left;
      mouseRef.current.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouseRef.current.x = -1000;
      mouseRef.current.y = -1000;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if(e.touches.length > 0) {
        const rect = canvas.getBoundingClientRect();
        mouseRef.current.x = e.touches[0].clientX - rect.left;
        mouseRef.current.y = e.touches[0].clientY - rect.top;
      }
    };
    
    const handleTouchEnd = () => {
      mouseRef.current.x = -1000;
      mouseRef.current.y = -1000;
    };

    window.addEventListener('resize', handleResize);
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);
    canvas.addEventListener('touchmove', handleTouchMove);
    canvas.addEventListener('touchend', handleTouchEnd);
    
    // Ensure fonts are loaded before calculating text coordinates
    if (document.fonts) {
      document.fonts.ready.then(() => {
        handleResize();
      });
    } else {
      handleResize();
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particlesRef.current.forEach(p => {
        p.update(mouseRef.current);
        p.draw(ctx);
      });
      animationRef.current = requestAnimationFrame(animate);
    };

    if (!animationRef.current) {
      animate();
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      canvas.removeEventListener('touchmove', handleTouchMove);
      canvas.removeEventListener('touchend', handleTouchEnd);
      
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
        animationRef.current = undefined;
      }
    };
  }, [text]);

  return <canvas ref={canvasRef} className="w-full h-full block" style={{ cursor: 'crosshair' }} />;
}
