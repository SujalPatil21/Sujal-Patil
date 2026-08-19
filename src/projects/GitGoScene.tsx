import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Box } from '@react-three/drei';

export default function GitGoScene() {
  const groupRef = useRef<THREE.Group>(null);
  
  // Minimal representation of thousands of problem folders compiling
  const numFolders = 50; // Visual approximation

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
      groupRef.current.rotation.z = Math.cos(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, -5]}>
      <mesh>
        <octahedronGeometry args={[1, 0]} />
        <meshBasicMaterial color="#FF4FD8" wireframe />
      </mesh>
      
      {Array.from({ length: numFolders }).map((_, i) => {
        const theta = (i / numFolders) * Math.PI * 2;
        const radius = 2 + Math.random() * 2;
        return (
          <Box 
            key={i} 
            args={[0.2, 0.2, 0.2]} 
            position={[Math.cos(theta) * radius, (Math.random() - 0.5) * 4, Math.sin(theta) * radius]}
          >
            <meshBasicMaterial color="#F5F7FF" transparent opacity={0.5} />
          </Box>
        );
      })}
    </group>
  );
}
