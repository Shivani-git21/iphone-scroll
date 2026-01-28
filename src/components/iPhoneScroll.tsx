'use client';

import { useRef, useEffect, useState, useCallback } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

const TOTAL_FRAMES = 40;
const FRAME_PATH = '/frames/ezgif-frame-';

interface TextOverlay {
  scrollStart: number;
  scrollEnd: number;
  title: string;
  subtitle?: string;
  position: 'center' | 'left' | 'right';
}

const textOverlays: TextOverlay[] = [
  {
    scrollStart: 0,
    scrollEnd: 0.2,
    title: 'iPhone Pro',
    subtitle: 'Forged in Titanium',
    position: 'center',
  },
  {
    scrollStart: 0.25,
    scrollEnd: 0.45,
    title: 'Titanium Design',
    subtitle: 'Aerospace-grade. Featherlight. Incredibly strong.',
    position: 'left',
  },
  {
    scrollStart: 0.5,
    scrollEnd: 0.7,
    title: 'A17 Pro Chip',
    subtitle: 'The most powerful chip ever in a smartphone.',
    position: 'right',
  },
  {
    scrollStart: 0.8,
    scrollEnd: 1,
    title: 'Experience Innovation',
    subtitle: 'Available Now',
    position: 'center',
  },
];

export default function IPhoneScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);
  const [canvasSize, setCanvasSize] = useState({ width: 0, height: 0 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Preload all images
  useEffect(() => {
    const loadImages = async () => {
      const loadedImages: HTMLImageElement[] = [];
      let loaded = 0;

      const promises = Array.from({ length: TOTAL_FRAMES }, (_, i) => {
        return new Promise<HTMLImageElement>((resolve, reject) => {
          const img = new Image();
          const frameNumber = String(i + 1).padStart(3, '0');
          img.src = `${FRAME_PATH}${frameNumber}.jpg`;

          img.onload = () => {
            loaded++;
            setLoadProgress(Math.round((loaded / TOTAL_FRAMES) * 100));
            resolve(img);
          };

          img.onerror = reject;
        });
      });

      try {
        const results = await Promise.all(promises);
        loadedImages.push(...results);
        setImages(loadedImages);

        // Set canvas dimensions based on first image
        if (loadedImages[0]) {
          setCanvasSize({
            width: loadedImages[0].naturalWidth,
            height: loadedImages[0].naturalHeight,
          });
        }

        setIsLoading(false);
      } catch (error) {
        console.error('Failed to load images:', error);
      }
    };

    loadImages();
  }, []);

  // Draw frame to canvas
  const drawFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');

    if (!canvas || !ctx || !images[frameIndex]) return;

    // Clear and draw
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(images[frameIndex], 0, 0, canvas.width, canvas.height);
  }, [images]);

  // Update canvas on scroll
  useEffect(() => {
    if (isLoading || images.length === 0) return;

    const unsubscribe = smoothProgress.on('change', (latest) => {
      const frameIndex = Math.min(
        Math.floor(latest * (TOTAL_FRAMES - 1)),
        TOTAL_FRAMES - 1
      );
      drawFrame(frameIndex);
    });

    // Draw initial frame
    drawFrame(0);

    return () => unsubscribe();
  }, [isLoading, images, smoothProgress, drawFrame]);

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      if (images[0]) {
        const windowWidth = window.innerWidth;
        const windowHeight = window.innerHeight;
        const imageAspect = images[0].naturalWidth / images[0].naturalHeight;
        const windowAspect = windowWidth / windowHeight;

        let width, height;
        if (windowAspect > imageAspect) {
          height = windowHeight;
          width = height * imageAspect;
        } else {
          width = windowWidth;
          height = width / imageAspect;
        }

        setCanvasSize({ width, height });
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [images]);

  // Get opacity for text overlay based on scroll progress
  const getTextOpacity = (overlay: TextOverlay, progress: number): number => {
    const fadeIn = 0.05;
    const fadeOut = 0.05;

    if (progress < overlay.scrollStart) return 0;
    if (progress > overlay.scrollEnd) return 0;

    // Fade in
    if (progress < overlay.scrollStart + fadeIn) {
      return (progress - overlay.scrollStart) / fadeIn;
    }

    // Fade out
    if (progress > overlay.scrollEnd - fadeOut) {
      return (overlay.scrollEnd - progress) / fadeOut;
    }

    return 1;
  };

  const currentProgress = useTransform(smoothProgress, (v) => v);

  return (
    <div
      ref={containerRef}
      className="relative h-[400vh] bg-black"
    >
      {/* Progress Bar */}
      <motion.div
        className="progress-bar"
        style={{ scaleX: scrollYProgress }}
      />

      {/* Loading State */}
      {isLoading && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black">
          <div className="loader mb-6" />
          <p className="text-body text-lg">
            Loading Experience
          </p>
          <p className="text-body mt-2 text-2xl font-semibold">
            {loadProgress}%
          </p>
        </div>
      )}

      {/* Sticky Canvas Container */}
      <div className="canvas-container">
        <canvas
          ref={canvasRef}
          width={canvasSize.width}
          height={canvasSize.height}
          className="canvas-element"
          style={{
            width: canvasSize.width || '100%',
            height: canvasSize.height || '100%',
          }}
        />

        {/* Text Overlays */}
        {!isLoading && textOverlays.map((overlay, index) => (
          <TextOverlayComponent
            key={index}
            overlay={overlay}
            progress={currentProgress}
            getOpacity={getTextOpacity}
          />
        ))}
      </div>
    </div>
  );
}

// Separate component for text overlays to use motion values
function TextOverlayComponent({
  overlay,
  progress,
  getOpacity,
}: {
  overlay: TextOverlay;
  progress: ReturnType<typeof useTransform<number, number>>;
  getOpacity: (overlay: TextOverlay, progress: number) => number;
}) {
  const opacity = useTransform(progress, (latest) => getOpacity(overlay, latest));
  const y = useTransform(progress, (latest) => {
    const op = getOpacity(overlay, latest);
    return (1 - op) * 30;
  });

  const positionClasses = {
    center: 'items-center text-center',
    left: 'items-start text-left pl-8 md:pl-16',
    right: 'items-end text-right pr-8 md:pr-16',
  };

  return (
    <motion.div
      className={`absolute inset-0 flex flex-col justify-center pointer-events-none ${positionClasses[overlay.position]}`}
      style={{ opacity, y }}
    >
      <motion.h2
        className={`feature-title mb-4 ${overlay.position === 'center' ? 'hero-title' : ''}`}
      >
        {overlay.title}
      </motion.h2>
      {overlay.subtitle && (
        <motion.p className="feature-description">
          {overlay.subtitle}
        </motion.p>
      )}
      {overlay.position === 'center' && overlay.scrollEnd === 1 && (
        <motion.div className="mt-8 flex gap-4 pointer-events-auto">
          <button className="cta-button">
            Buy Now
          </button>
          <button className="cta-button cta-secondary">
            Learn More
          </button>
        </motion.div>
      )}
    </motion.div>
  );
}
