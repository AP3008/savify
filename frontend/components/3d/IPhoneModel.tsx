'use client';

import { forwardRef, useRef, useImperativeHandle, useEffect } from 'react';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

// Preload the model for better performance
useGLTF.preload('/3D/iphone_16.glb');

export interface IPhoneModelHandle {
  group: THREE.Group | null;
  position: THREE.Vector3 | null;
  rotation: THREE.Euler | null;
}

interface IPhoneModelProps {
  scale?: number;
  initialPosition?: [number, number, number];
}

const IPhoneModel = forwardRef<IPhoneModelHandle, IPhoneModelProps>(
  ({ scale = 1, initialPosition = [0, -5, 0] }, ref) => {
    const groupRef = useRef<THREE.Group>(null);
    const { scene } = useGLTF('/3D/iphone_16.glb');

    // Clone the scene to avoid mutations
    const clonedScene = scene.clone();

    // Expose refs for GSAP animation control
    useImperativeHandle(ref, () => ({
      group: groupRef.current,
      get position() {
        return groupRef.current?.position ?? null;
      },
      get rotation() {
        return groupRef.current?.rotation ?? null;
      },
    }));

    // Apply initial material enhancements for premium look
    useEffect(() => {
      if (groupRef.current) {
        groupRef.current.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            // Enhance materials for better lighting response
            if (child.material) {
              const mat = child.material as THREE.MeshStandardMaterial;
              if (mat.metalness !== undefined) {
                mat.metalness = 0.9;
                mat.roughness = 0.1;
                mat.envMapIntensity = 1.5;
              }
            }
          }
        });
      }
    }, []);

    return (
      <group ref={groupRef} scale={scale} position={initialPosition}>
        <primitive object={clonedScene} />

        {/* Studio lighting for premium phone appearance */}
        <spotLight
          position={[3, 3, 3]}
          intensity={2}
          angle={0.4}
          penumbra={0.5}
          color="#ffffff"
        />
        <spotLight
          position={[-3, 2, 2]}
          intensity={1}
          angle={0.3}
          penumbra={0.8}
          color="#4adeed"
        />
        <pointLight
          position={[0, -2, 2]}
          intensity={0.5}
          color="#857ba1"
        />
      </group>
    );
  }
);

IPhoneModel.displayName = 'IPhoneModel';

export default IPhoneModel;
