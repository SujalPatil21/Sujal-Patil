import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function StarField() {
  const points = useRef<THREE.Points>(null);
  
  const isMobile = window.innerWidth < 768;
  const count = isMobile ? 3000 : 8000; // Drastically increased for depth

  const [positions, colors, sizes] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const sz = new Float32Array(count);
    
    for (let i = 0; i < count; i++) {
      // Spherical distribution but stretching very far back
      const r = 20 + Math.pow(Math.random(), 3) * 300; 
      const theta = 2 * Math.PI * Math.random();
      const phi = Math.acos(2 * Math.random() - 1);
      
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
      
      // Size relative to distance
      const distanceRatio = (r - 20) / 300;
      sz[i] = (1.0 - distanceRatio) * 0.12 + 0.01; 
      
      // Subtly vary star colors (most are white/blue-white, some violet/cyan)
      const colorChance = Math.random();
      let color = new THREE.Color('#FFFFFF');
      if (colorChance > 0.95) color.set('#39DDF5'); // Cyan
      else if (colorChance > 0.9) color.set('#7047FF'); // Violet
      else if (colorChance > 0.85) color.set('#FFD6A3'); // Warm
      else if (colorChance > 0.6) color.set('#B9C2E2'); // Blue-white
      
      col[i * 3] = color.r;
      col[i * 3 + 1] = color.g;
      col[i * 3 + 2] = color.b;
    }
    return [pos, col, sz];
  }, [count]);

  useFrame((state) => {
    if (points.current) {
      // Imperceptible rotation
      points.current.rotation.y = state.clock.elapsedTime * 0.0002;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        <bufferAttribute attach="attributes-size" args={[sizes, 1]} />
      </bufferGeometry>
      <shaderMaterial
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        vertexColors
        vertexShader={`
          attribute float size;
          varying vec3 vColor;
          void main() {
            vColor = color;
            vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
            gl_PointSize = size * (300.0 / -mvPosition.z);
            gl_Position = projectionMatrix * mvPosition;
          }
        `}
        fragmentShader={`
          varying vec3 vColor;
          void main() {
            float d = distance(gl_PointCoord, vec2(0.5));
            if (d > 0.5) discard;
            float alpha = smoothstep(0.5, 0.1, d) * (0.3 + (vColor.r * 0.3)); // slight brightness variation
            gl_FragColor = vec4(vColor, alpha);
          }
        `}
      />
    </points>
  );
}
