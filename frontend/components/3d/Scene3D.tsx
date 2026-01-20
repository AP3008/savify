'use client';

import { Canvas } from '@react-three/fiber';
import { ReactNode, useEffect, useState, Suspense } from 'react';

interface Scene3DProps {
  children: ReactNode;
  className?: string;
}

function CanvasLoader({ className }: { className?: string }) {
  return <div className={`${className} bg-gradient-to-br from-cyan-500/20 to-indigo-500/20`} />;
}

export default function Scene3D({ children, className }: Scene3DProps) {
  const [hasWebGL, setHasWebGL] = useState<boolean | null>(null);

  useEffect(() => {
    // Detect WebGL support
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      setHasWebGL(!!gl);
    } catch {
      setHasWebGL(false);
    }
  }, []);

  // Still checking WebGL support
  if (hasWebGL === null) {
    return <CanvasLoader className={className} />;
  }

  // No WebGL support
  if (!hasWebGL) {
    return (
      <div className={`${className} flex items-center justify-center bg-gradient-to-br from-cyan-500/20 to-indigo-500/20 backdrop-blur-sm rounded-3xl`}>
        <p className="text-white/70 text-center px-8">
          Your browser doesn&apos;t support 3D graphics. <br />
          Please use a modern browser for the best experience.
        </p>
      </div>
    );
  }

  return (
    <Suspense fallback={<CanvasLoader className={className} />}>
      <Canvas
        className={className}
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        frameloop="demand"
      >
        {children}
      </Canvas>
    </Suspense>
  );
}
