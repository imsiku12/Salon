"use client";

import { useEffect, useRef } from "react";

export function BackgroundEffects() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    window.addEventListener("resize", handleResize);

    const isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0;

    // Smooth cursor tracking
    const mouse = { x: width / 2, y: height / 2 };
    const current = { x: width / 2, y: height / 2 };

    const handleMouseMove = (e: MouseEvent) => {
      if (isTouchDevice) return;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    window.addEventListener("mousemove", handleMouseMove);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (!isTouchDevice) {
        // Interpolate current position for smoothness (easing)
        current.x += (mouse.x - current.x) * 0.15;
        current.y += (mouse.y - current.y) * 0.15;

        // Draw outer glowing halo (orange/red)
        const radius = 300;
        const gradient = ctx.createRadialGradient(
          current.x, current.y, 0,
          current.x, current.y, radius
        );
        gradient.addColorStop(0, "rgba(0, 240, 255, 0.15)"); // Cyan core
        gradient.addColorStop(0.3, "rgba(0, 240, 255, 0.05)");
        gradient.addColorStop(1, "rgba(0, 240, 255, 0)");
        
        ctx.beginPath();
        ctx.fillStyle = gradient;
        ctx.arc(current.x, current.y, radius, 0, Math.PI * 2);
        ctx.fill();

        // Draw inner ring (like the image)
        ctx.beginPath();
        ctx.strokeStyle = "rgba(0, 255, 102, 0.3)";
        ctx.lineWidth = 1;
        ctx.arc(current.x, current.y, 20, 0, Math.PI * 2);
        ctx.stroke();

        // Draw inner bright dot
        ctx.beginPath();
        ctx.fillStyle = "rgba(0, 255, 102, 0.8)";
        ctx.arc(current.x, current.y, 4, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[1] mix-blend-screen"
      aria-hidden="true"
    />
  );
}
