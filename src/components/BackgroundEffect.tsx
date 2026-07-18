import React, { useEffect, useRef } from "react";

export default function BackgroundEffect() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Particle setup
    const particlesCount = 45;
    const particles: {
      x: number;
      y: number;
      radius: number;
      speedX: number;
      speedY: number;
      alpha: number;
      fadeSpeed: number;
    }[] = [];

    for (let i = 0; i < particlesCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 2.5 + 0.5,
        speedX: (Math.random() - 0.5) * 0.2,
        speedY: (Math.random() - 0.5) * 0.2 - 0.1, // slightly drifting upwards
        alpha: Math.random() * 0.6 + 0.2,
        fadeSpeed: (Math.random() - 0.5) * 0.005,
      });
    }

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw subtle soft crimson particles
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(224, 109, 109, ${p.alpha})`;
        ctx.fill();

        // Update positions
        p.x += p.speedX;
        p.y += p.speedY;

        // Oscillate transparency for a beautiful star-like twinkle
        p.alpha += p.fadeSpeed;
        if (p.alpha > 0.85 || p.alpha < 0.15) {
          p.fadeSpeed = -p.fadeSpeed;
        }

        // Boundary checks
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div id="ambient-background" className="fixed inset-0 -z-20 overflow-hidden bg-[#FCF8F7] pointer-events-none">
      {/* Drifting Glassy Color Blobs */}
      <div 
        id="blob-gold-1"
        className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#E06D6D] opacity-[0.06] blur-[120px] animate-drift-slow"
      />
      <div 
        id="blob-gold-2"
        className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-[#C94A4A] opacity-[0.05] blur-[140px] animate-drift-reverse"
      />
      <div 
        id="blob-cream"
        className="absolute top-[30%] right-[20%] w-[40vw] h-[40vw] rounded-full bg-[#F5E8E4] opacity-[0.15] blur-[100px] animate-drift-slow"
      />
      
      {/* Drifting Golden Dust Particle Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 block" />
    </div>
  );
}
