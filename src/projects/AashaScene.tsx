import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Torus } from '@react-three/drei';

export default function AashaScene() {
  const groupRef = useRef<THREE.Group>(null);
  
  // Minimal representation of offline sync
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.x = state.clock.elapsedTime * 0.2;
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, -5]}>
      {/* Central Device */}
      <mesh>
        <boxGeometry args={[1, 1.5, 0.2]} />
        <meshBasicMaterial color="#39E7FF" transparent opacity={0.8} />
      </mesh>
      
      {/* Sync Rings */}
      <Torus args={[2, 0.05, 16, 100]} rotation={[Math.PI / 2, 0, 0]}>
        <meshBasicMaterial color="#FFB86B" wireframe transparent opacity={0.5} />
      </Torus>
      <Torus args={[3, 0.02, 16, 100]} rotation={[0, Math.PI / 2, 0]}>
        <meshBasicMaterial color="#8B5CFF" wireframe transparent opacity={0.3} />
      </Torus>
    </group>
  );
}
