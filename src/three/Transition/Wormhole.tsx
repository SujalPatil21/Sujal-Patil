import { useGLTF, useAnimations } from '@react-three/drei';
import { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function Wormhole() {
  const { scene, animations } = useGLTF('/models/wormhole.glb');
  const ref = useRef<THREE.Group>(null);
  const { actions } = useAnimations(animations, ref);

  useEffect(() => {
    // Play any baked animations (if the asset has them)
    if (actions && Object.keys(actions).length > 0) {
      const firstAction = Object.values(actions)[0];
      firstAction?.play();
    }
  }, [actions]);

  useFrame((_, delta) => {
    if (ref.current) {
      // Very slow rotation to complement the camera fall
      ref.current.rotation.z -= 0.1 * delta;
    }
  });

  return (
    // Positioned deep in the Z-axis, scale assumes a normalized asset
    <group position={[0, 0, -80]} rotation={[Math.PI / 2, 0, 0]} scale={[10, 10, 10]} ref={ref}>
      <primitive object={scene} />
    </group>
  );
}

useGLTF.preload('/models/wormhole.glb');
