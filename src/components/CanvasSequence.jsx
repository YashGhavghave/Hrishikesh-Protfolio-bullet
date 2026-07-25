import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function CanvasSequence() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    
    let renderRequested = false;

    // Canvas sizing
    const setCanvasSize = () => {
      const dpr = window.devicePixelRatio || 1;
      
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      
      context.scale(dpr, dpr);
      
      context.imageSmoothingEnabled = true;
      
      requestRender();
    };

    const frameCount = 240;
    const currentFrame = (index) => `/images_1440p/ezgif-frame-${(index + 1).toString().padStart(3, '0')}.jpg`;

    const images = [];
    const imageSeq = { frame: 0 };

    const render = () => {
      renderRequested = false;
      const frameIndex = Math.round(imageSeq.frame);
      const img = images[frameIndex];
      
      // Safety check to ensure image is fully loaded before drawing
      if (img && img.complete && img.naturalWidth > 0) {
        const w = window.innerWidth;
        const h = window.innerHeight;
        const imgW = img.naturalWidth;
        const imgH = img.naturalHeight;

        // Calculate aspect ratio to fit the screen and scale it down slightly
        const hRatio = w / imgW;
        const vRatio = h / imgH;
        
        // Use Math.min to achieve a 'contain' effect, and multiply by 0.8 for 80% screen size
        const ratio = Math.min(hRatio, vRatio) * 0.8;
        
        const centerShift_x = (w - imgW * ratio) / 2;
        const centerShift_y = (h - imgH * ratio) / 2;
        
        context.clearRect(0, 0, w, h);
        context.drawImage(
          img, 
          0, 0, imgW, imgH,
          centerShift_x, centerShift_y, imgW * ratio, imgH * ratio
        );
      }
    };

    const requestRender = () => {
      if (!renderRequested) {
        renderRequested = true;
        requestAnimationFrame(render);
      }
    };

    // Initialize size and listener
    setCanvasSize();
    window.addEventListener('resize', setCanvasSize);

    // Bulletproof image preloader
    for (let i = 0; i < frameCount; i++) {
      const img = new Image();
      img.onload = () => {
        // Force a render if this specific image finishes loading while we are scrolled to it
        if (Math.round(imageSeq.frame) === i) {
          requestRender();
        }
        if (i === 0) {
          ScrollTrigger.refresh();
        }
      };
      img.src = currentFrame(i);
      images.push(img);
    }

    // GSAP ScrollTrigger for the image sequence
    const st = gsap.to(imageSeq, {
      frame: frameCount - 1,
      snap: "frame",
      ease: "none",
      scrollTrigger: {
        trigger: ".scroll-container",
        start: "top top",
        end: "bottom bottom",
        scrub: 0.2, // Tighter, snappier feel for 1440p images
      },
      onUpdate: requestRender,
    });

    return () => {
      window.removeEventListener('resize', setCanvasSize);
      st.kill();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div className="canvas-container">
      <div className="canvas-bg-glow" style={{ backgroundColor: 'transparent' }}></div>
      <canvas ref={canvasRef} style={{ mixBlendMode: 'lighten' }}></canvas>
      {/* 0.4 black overlay to enhance look */}
      <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', backgroundColor: 'rgba(0, 0, 0, 0.4)', zIndex: 5, pointerEvents: 'none' }}></div>
    </div>
  );
}
