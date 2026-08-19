import { useRef, useState, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { Text } from '@react-three/drei';
import gsap from 'gsap';
import { useAppStore } from '../hooks/useAppStore';
import { useCursorStore } from '../hooks/useCursorStore';

const DESTINATIONS = [
  { id: 'about', label: 'ABOUT', position: new THREE.Vector3(-4, 2, -5), color: '#39E7FF' },
  { id: 'skills', label: 'SKILLS', position: new THREE.Vector3(4, 3, -8), color: '#8B5CFF' },
  { id: 'work', label: 'PROJECTS', position: new THREE.Vector3(0, 0, -3), color: '#FF4FD8' },
  { id: 'experience', label: 'EXPERIENCE', position: new THREE.Vector3(-5, -2, -6), color: '#3D6BFF' },
  { id: 'achievements', label: 'ACHIEVEMENTS', position: new THREE.Vector3(5, -3, -7), color: '#FFB86B' },
  { id: 'contact', label: 'CONTACT', position: new THREE.Vector3(0, -5, -10), color: '#F5F7FF' },
];

function DestinationNode({ dest, onClick }: { dest: typeof DESTINATIONS[0], onClick: (id: string) => void }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const { setHovered } = useCursorStore();
  const [hovered, setHoverState] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.5 + dest.position.x;
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.3 + dest.position.y;
      
      // Gentle floating
      meshRef.current.position.y = dest.position.y + Math.sin(state.clock.elapsedTime + dest.position.x) * 0.2;
    }
  });

  return (
    <group position={dest.position}>
      <mesh
        ref={meshRef}
        onClick={() => onClick(dest.id)}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHoverState(true);
          setHovered(true, 'EXPLORE');
          document.body.style.cursor = 'none';
        }}
        onPointerOut={() => {
          setHoverState(false);
          setHovered(false);
        }}
      >
        <octahedronGeometry args={[hovered ? 0.6 : 0.5, 0]} />
        <meshBasicMaterial 
          color={dest.color} 
          wireframe={!hovered} 
          transparent 
          opacity={hovered ? 0.8 : 0.4} 
        />
      </mesh>
      
      {/* Label appears on hover */}
      <Text
        position={[0, -1, 0]}
        fontSize={0.3}
        color={dest.color}
        font="/fonts/Inter-Bold.woff" // Assuming we have standard font or fallback to default
        anchorX="center"
        anchorY="middle"
        fillOpacity={hovered ? 1 : 0}
      >
        {dest.label}
      </Text>
    </group>
  );
}

export default function Universe3D() {
  const { camera } = useThree();
  const { setActiveDestination } = useAppStore();

  // Reset camera from transition end-state (z=-75) to universe starting position
  useEffect(() => {
    gsap.to(camera.position, {
      x: 0,
      y: 0,
      z: 5,
      duration: 2,
      ease: 'power3.inOut',
    });
    if (camera instanceof THREE.PerspectiveCamera) {
      gsap.to(camera, {
        fov: 60,
        duration: 2,
        ease: 'power3.inOut',
        onUpdate: () => camera.updateProjectionMatrix(),
      });
    }
    gsap.to(camera.rotation, {
      x: 0,
      y: 0,
      z: 0,
      duration: 2,
      ease: 'power3.inOut',
    });
  }, [camera]);

  const handleDestinationClick = (id: string) => {
    setActiveDestination(id);
    
    // Animate camera slightly towards the clicked node
    const target = DESTINATIONS.find(d => d.id === id);
    if (target) {
      gsap.to(camera.position, {
        x: target.position.x * 0.5,
        y: target.position.y * 0.5,
        z: target.position.z + 5, // Stand back a bit
        duration: 1.5,
        ease: 'power3.inOut'
      });
      
      gsap.to(camera.rotation, {
        x: 0,
        y: 0,
        z: 0,
        duration: 1.5,
        ease: 'power3.inOut'
      });
    }
  };

  return (
    <group>
      {DESTINATIONS.map((dest) => (
        <DestinationNode key={dest.id} dest={dest} onClick={handleDestinationClick} />
      ))}
    </group>
  );
}
