'use client';

/**
 * MeshCanvas - Interactive generative mesh background using HTML5 Canvas
 * Creates flowing sine-wave lines with mouse-driven ripple distortion
 */

import { useEffect, useRef, useCallback } from 'react';

// ============================================================================
// TYPES
// ============================================================================

interface WaveLine {
  baseY: number;
  frequency: number;
  amplitude: number;
  phase: number;
  speed: number;
  opacity: number;
  strokeWidth: number;
  color: string;
}

interface MouseState {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  strength: number;
}

// ============================================================================
// CONSTANTS
// ============================================================================

const WAVE_COLORS = ['#4adeed', '#6dd5ed', '#8eeaf4', '#3bc4d9'];
const WAVE_COUNT = 20;
const RIPPLE_RADIUS = 250;
const MOUSE_LERP_FACTOR = 0.08;
const RIPPLE_FADE_FACTOR = 0.05;

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

function generateWaveLines(count: number): WaveLine[] {
  return Array.from({ length: count }, (_, i) => {
    const normalizedIndex = i / (count - 1);
    return {
      baseY: 0.05 + (i / (count + 1)) * 0.9,
      frequency: 0.5 + Math.random() * 2,
      amplitude: 25 + Math.random() * 50,
      phase: Math.random() * Math.PI * 2,
      speed: 0.2 + Math.random() * 0.6,
      opacity: 0.12 + normalizedIndex * 0.53,
      strokeWidth: 0.8 + normalizedIndex * 1.5,
      color: WAVE_COLORS[i % WAVE_COLORS.length],
    };
  });
}

// Smoothstep falloff with outward-propagating wave
function calculateRippleEffect(
  x: number,
  y: number,
  mouseX: number,
  mouseY: number,
  time: number,
  strength: number
): number {
  const dx = x - mouseX;
  const dy = y - mouseY;
  const distance = Math.sqrt(dx * dx + dy * dy);

  if (distance > RIPPLE_RADIUS) return 0;

  const normalizedDist = distance / RIPPLE_RADIUS;
  const falloff = 1 - normalizedDist;
  const smoothFalloff = falloff * falloff * (3 - 2 * falloff);
  const rippleWave = Math.sin(distance * 0.03 - time * 4);

  return rippleWave * smoothFalloff * strength * 35;
}

// ============================================================================
// COMPONENT
// ============================================================================

export default function MeshCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const waveLinesRef = useRef<WaveLine[]>([]);
  const mouseRef = useRef<MouseState>({
    x: 0,
    y: 0,
    targetX: 0,
    targetY: 0,
    strength: 0,
  });
  const animationRef = useRef<number>(0);

  // Radial gradient: light purple (#857ba1) at origin to deep blue (#082e49)
  const drawBackground = useCallback((
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number
  ) => {
    const gradient = ctx.createRadialGradient(
      0, 0, 0,
      width * 0.5, height * 0.5,
      Math.max(width, height) * 1.2
    );
    gradient.addColorStop(0, '#857ba1');
    gradient.addColorStop(1, '#082e49');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
  }, []);

  const drawWaveLine = useCallback((
    ctx: CanvasRenderingContext2D,
    line: WaveLine,
    width: number,
    height: number,
    time: number,
    mouse: MouseState
  ) => {
    ctx.beginPath();
    ctx.strokeStyle = line.color;
    ctx.globalAlpha = line.opacity;
    ctx.lineWidth = line.strokeWidth;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const baseY = line.baseY * height;
    const step = 3;

    for (let x = 0; x <= width; x += step) {
      const normalizedX = x / width;

      // Base sine wave + ripple distortion
      let y = baseY + Math.sin(
        normalizedX * Math.PI * 2 * line.frequency +
        line.phase +
        time * line.speed
      ) * line.amplitude;

      y += calculateRippleEffect(x, y, mouse.x, mouse.y, time, mouse.strength);

      if (x === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    }

    ctx.stroke();
    ctx.globalAlpha = 1;
  }, []);

  const animate = useCallback((time: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const timeInSeconds = time * 0.001;
    const width = canvas.width / (window.devicePixelRatio || 1);
    const height = canvas.height / (window.devicePixelRatio || 1);

    // Smooth mouse position interpolation (lerp)
    const mouse = mouseRef.current;
    mouse.x += (mouse.targetX - mouse.x) * MOUSE_LERP_FACTOR;
    mouse.y += (mouse.targetY - mouse.y) * MOUSE_LERP_FACTOR;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawBackground(ctx, width, height);

    waveLinesRef.current.forEach((line) => {
      drawWaveLine(ctx, line, width, height, timeInSeconds, mouse);
    });

    animationRef.current = requestAnimationFrame(animate);
  }, [drawBackground, drawWaveLine]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    waveLinesRef.current = generateWaveLines(WAVE_COUNT);

    // Handle retina displays with devicePixelRatio scaling
    const updateSize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.targetX = e.clientX - rect.left;
      mouseRef.current.targetY = e.clientY - rect.top;
      mouseRef.current.strength = Math.min(mouseRef.current.strength + RIPPLE_FADE_FACTOR * 2, 1);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const rect = canvas.getBoundingClientRect();
        const touch = e.touches[0];
        mouseRef.current.targetX = touch.clientX - rect.left;
        mouseRef.current.targetY = touch.clientY - rect.top;
        mouseRef.current.strength = Math.min(mouseRef.current.strength + RIPPLE_FADE_FACTOR * 2, 1);
      }
    };

    const handleMouseLeave = () => {
      const fadeOut = () => {
        if (mouseRef.current.strength > 0) {
          mouseRef.current.strength = Math.max(mouseRef.current.strength - RIPPLE_FADE_FACTOR, 0);
          if (mouseRef.current.strength > 0) {
            requestAnimationFrame(fadeOut);
          }
        }
      };
      fadeOut();
    };

    updateSize();

    window.addEventListener('resize', updateSize);
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);
    canvas.addEventListener('touchmove', handleTouchMove, { passive: true });
    canvas.addEventListener('touchend', handleMouseLeave);

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', updateSize);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      canvas.removeEventListener('touchmove', handleTouchMove);
      canvas.removeEventListener('touchend', handleMouseLeave);
      cancelAnimationFrame(animationRef.current);
    };
  }, [animate]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      aria-hidden="true"
    />
  );
}
