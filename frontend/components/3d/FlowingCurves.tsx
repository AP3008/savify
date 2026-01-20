'use client';

import { useRef, useState, useEffect } from 'react';
import { useFrame, useThree, invalidate } from '@react-three/fiber';
import * as THREE from 'three';

export default function FlowingCurves() {
  const groupRef = useRef<THREE.Group>(null);
  const { pointer, size } = useThree();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Detect mobile based on canvas size
    setIsMobile(size.width < 768);
  }, [size.width]);

  // Smooth mouse tracking with lerp
  const targetRotation = useRef({ x: 0, y: 0 });
  const currentRotation = useRef({ x: 0, y: 0 });

  useFrame((state, delta) => {
    if (groupRef.current) {
      // Base auto-rotation
      groupRef.current.rotation.y += delta * 0.15;

      // Request next frame for continuous animation
      invalidate();

      if (!isMobile) {
        // Mouse interaction: update target rotation
        targetRotation.current.x = pointer.y * 0.3;
        targetRotation.current.y = pointer.x * 0.3;

        // Smooth interpolation (lerp) for fluid movement
        currentRotation.current.x += (targetRotation.current.x - currentRotation.current.x) * 0.05;
        currentRotation.current.y += (targetRotation.current.y - currentRotation.current.y) * 0.05;

        // Apply interactive rotation
        groupRef.current.rotation.x = currentRotation.current.x;
        groupRef.current.rotation.z = currentRotation.current.y * 0.5;
      }
    }
  });

  // Generate curve geometries (simplified on mobile)
  const curveCount = isMobile ? 2 : 4;
  const tubeSegments = isMobile ? 50 : 100;
  const radialSegments = isMobile ? 8 : 16;

  // Create parametric curve paths
  const createCurvePath = (index: number): THREE.Curve<THREE.Vector3> => {
    const points: THREE.Vector3[] = [];
    const radius = 2 + index * 0.3;
    const height = 1.5;
    const twists = 2 + index * 0.5;

    for (let i = 0; i <= 100; i++) {
      const t = i / 100;
      const angle = t * Math.PI * 2 * twists;

      // Create flowing ribbon pattern
      const x = Math.cos(angle) * radius * Math.cos(t * Math.PI);
      const y = (t - 0.5) * height * 2 + Math.sin(angle * 2) * 0.5;
      const z = Math.sin(angle) * radius * Math.cos(t * Math.PI);

      points.push(new THREE.Vector3(x, y, z));
    }

    return new THREE.CatmullRomCurve3(points);
  };

  // Create ribbon meshes
  const ribbons = [];
  for (let i = 0; i < curveCount; i++) {
    const curve = createCurvePath(i);
    const geometry = new THREE.TubeGeometry(curve, tubeSegments, 0.02, radialSegments, false);

    ribbons.push(
      <mesh key={i} geometry={geometry}>
        <meshBasicMaterial
          color="#4adeed"
          wireframe={true}
          transparent={true}
          opacity={0.6}
        />
      </mesh>
    );
  }

  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={1.2} color="#4adeed" />
      <pointLight position={[-5, -5, 5]} intensity={0.6} color="#120052" />
      <group ref={groupRef}>{ribbons}</group>
    </>
  );
}
