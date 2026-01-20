'use client';

import { useEffect, useState } from 'react';
import Scene3D from './Scene3D';
import FlowingCurves from './FlowingCurves';

export default function Hero3DScene() {
  const [isBrowser, setIsBrowser] = useState(false);

  useEffect(() => {
    setIsBrowser(true);
  }, []);

  if (!isBrowser) {
    return <div className="absolute inset-0 z-0 bg-gradient-to-br from-cyan-500/20 to-indigo-500/20" />;
  }

  return (
    <Scene3D className="absolute inset-0 z-0">
      <FlowingCurves />
    </Scene3D>
  );
}
