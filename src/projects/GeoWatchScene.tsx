import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Points, PointMaterial } from '@react-three/drei';

export default function GeoWatchScene() {
  const pointsRef = useRef<THREE.Points>(null);
  
  // Minimal representation of GPS data / DBSCAN clustering
  const count = 500;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const radius = 2 + Math.random() * 2;
    const angle = Math.random() * Math.PI * 2;
    // Group into "clusters"
    const cluster = Math.floor(Math.random() * 3);
    const cx = Math.cos(cluster * Math.PI * 2 / 3) * 3;
    const cz = Math.sin(cluster * Math.PI * 2 / 3) * 3;
    
    positions[i * 3] = cx + Math.cos(angle) * radius * Math.random();
    positions[i * 3 + 1] = (Math.random() - 0.5) * 0.5;
    positions[i * 3 + 2] = cz + Math.sin(angle) * radius * Math.random();
  }

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
  });

  return (
    <group position={[0, 0, -5]}>
      <Points ref={pointsRef} positions={positions} stride={3}>
        <PointMaterial transparent color="#39E7FF" size={0.1} sizeAttenuation={true} depthWrite={false} blending={THREE.AdditiveBlending} />
      </Points>
      {/* Planetary grid */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[15, 15, 20, 20]} />
        <meshBasicMaterial color="#3D6BFF" wireframe transparent opacity={0.1} />
      </mesh>
    </group>
  );
}
