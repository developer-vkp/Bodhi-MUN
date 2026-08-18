import React, { useState, useEffect, useRef } from 'react';

export const LogoIntro: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [isFading, setIsFading] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const videoSrc = `${import.meta.env.BASE_URL}videos/bodhi-mun-logo-intro.mp4`.replace('//', '/');

  useEffect(() => {
    // Check for prefers-reduced-motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      setIsFading(true);
      const timer = setTimeout(() => setIsVisible(false), 300);
      return () => clearTimeout(timer);
    }

    // Lock body scrolling during intro playback
    document.body.style.overflow = 'hidden';

    // Safety fallback timer to prevent being trapped if video stalls
    const safetyTimeout = setTimeout(() => {
      handleComplete();
    }, 10000);

    return () => {
      clearTimeout(safetyTimeout);
      document.body.style.overflow = '';
    };
  }, []);

  const handleComplete = () => {
    if (isFading || !isVisible) return;
    setIsFading(true);

    // Fade to homepage over 700ms
    setTimeout(() => {
      setIsVisible(false);
      document.body.style.overflow = '';
    }, 700);
  };

  const handleVideoEnded = () => {
    // Short pause after onEnded to let the viewer register the completed logo animation
    setTimeout(() => {
      handleComplete();
    }, 300);
  };

  const handleVideoError = () => {
    // Immediate smooth fallback on video load error
    handleComplete();
  };

  if (!isVisible) return null;

  return (
    <div
      className={`fixed inset-0 w-screen h-screen bg-white z-[9999] flex items-center justify-center transition-opacity duration-700 ease-out ${
        isFading ? 'opacity-0 pointer-events-none' : 'opacity-100 pointer-events-auto'
      }`}
      style={{ transitionDuration: '700ms' }}
      aria-hidden="true"
    >
      <video
        ref={videoRef}
        src={videoSrc}
        autoPlay
        muted
        playsInline
        preload="auto"
        onEnded={handleVideoEnded}
        onError={handleVideoError}
        className="w-full h-full object-contain block bg-white"
      />
    </div>
  );
};
