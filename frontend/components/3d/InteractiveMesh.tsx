'use client';

import { useRef, useMemo, useState, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

// Vertex shader for mesh distortion
const vertexShader = `
  uniform vec2 uMouse;
  uniform float uTime;

  varying vec2 vUv;
  varying float vDistortion;

  void main() {
    vUv = uv;

    vec3 pos = position;

    // Mouse influence with distance falloff
    float dist = distance(pos.xy, uMouse);
    float influence = smoothstep(4.0, 0.0, dist);

    // Wave distortion
    pos.z += sin(pos.x * 1.5 + uTime * 0.8) * 0.15;
    pos.z += cos(pos.y * 1.5 + uTime * 0.6) * 0.15;

    // Mouse push effect
    pos.z += influence * 0.8;

    vDistortion = pos.z;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

// Fragment shader for color gradient
const fragmentShader = `
  uniform vec3 uColor1;
  uniform vec3 uColor2;
  uniform float uOpacity;

  varying float vDistortion;

  void main() {
    vec3 color = mix(uColor2, uColor1, smoothstep(-0.2, 0.8, vDistortion));
    gl_FragColor = vec4(color, uOpacity);
  }
`;

export default function InteractiveMesh() {
  const meshRef = useRef<THREE.Mesh>(null);
  const { pointer, viewport, size } = useThree();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(size.width < 768);
  }, [size.width]);

  // Geometry with segments based on device
  const geometry = useMemo(() => {
    const segments = isMobile ? 25 : 50;
    return new THREE.PlaneGeometry(16, 16, segments, segments);
  }, [isMobile]);

  // Custom shader material
  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uMouse: { value: new THREE.Vector2(0, 0) },
        uTime: { value: 0 },
        uColor1: { value: new THREE.Color('#4adeed') }, // brand.cyan
        uColor2: { value: new THREE.Color('#120052') }, // brand.indigo
        uOpacity: { value: 0.7 },
      },
      vertexShader,
      fragmentShader,
      wireframe: true,
      transparent: true,
      side: THREE.DoubleSide,
    });
  }, []);

  // Smooth mouse tracking
  const targetMouse = useRef(new THREE.Vector2(0, 0));
  const currentMouse = useRef(new THREE.Vector2(0, 0));

  useFrame((state, delta) => {
    if (!material) return;

    // Update time
    material.uniforms.uTime.value += delta;

    // Update mouse position with smooth lerp
    if (!isMobile) {
      targetMouse.current.set(
        pointer.x * viewport.width * 0.5,
        pointer.y * viewport.height * 0.5
      );

      currentMouse.current.lerp(targetMouse.current, 0.08);
      material.uniforms.uMouse.value.copy(currentMouse.current);
    }

    // Subtle rotation
    if (meshRef.current) {
      meshRef.current.rotation.z += delta * 0.02;
    }
  });

  return (
    <mesh
      ref={meshRef}
      geometry={geometry}
      material={material}
      position={[0, 0, -2]}
    />
  );
}
