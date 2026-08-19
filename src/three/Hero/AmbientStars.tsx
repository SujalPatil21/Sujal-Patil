import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { transition, getStarSpeedMultiplier } from './transitionController';

export default function AmbientStars({ count = 1500 }) {
  const pointsRef = useRef<THREE.Points>(null);

  const [positions, colors, sizes] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const sz = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const r = 15 + Math.random() * 85;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);

      // Depth-based: far stars smaller/dimmer, near stars slightly larger
      const normalizedDist = r / 100;
      sz[i] = 0.08 + (1 - normalizedDist) * 0.15;

      // Color: mostly white/blue-white, few warm/cyan accents
      const roll = Math.random();
      let starColor: THREE.Color;
      if (roll < 0.70) {
        starColor = new THREE.Color('#C8D8FF').lerp(new THREE.Color('#FFFFFF'), Math.random() * 0.5);
      } else if (roll < 0.85) {
        starColor = new THREE.Color('#4BB8FF').lerp(new THREE.Color('#D0E8FF'), Math.random());
      } else if (roll < 0.93) {
        starColor = new THREE.Color('#FFE8C8').lerp(new THREE.Color('#FFFFFF'), Math.random() * 0.3);
      } else {
        starColor = new THREE.Color('#C8B8FF').lerp(new THREE.Color('#FFFFFF'), Math.random() * 0.3);
      }

      // Dim far stars
      const brightnessFade = 0.4 + (1 - normalizedDist) * 0.6;
      col[i * 3] = starColor.r * brightnessFade;
      col[i * 3 + 1] = starColor.g * brightnessFade;
      col[i * 3 + 2] = starColor.b * brightnessFade;
    }
    return [pos, col, sz];
  }, [count]);

  useFrame((_, delta) => {
    if (!pointsRef.current) return;

    const p = transition.progress;
    const speedMult = getStarSpeedMultiplier(p);
    const baseSpeed = 0.01;

    pointsRef.current.rotation.y += baseSpeed * speedMult * delta;
    pointsRef.current.rotation.z += baseSpeed * speedMult * 0.5 * delta;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.15}
        vertexColors
        transparent
        opacity={0.6}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}
