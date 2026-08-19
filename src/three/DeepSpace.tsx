import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function DeepSpace() {
  const galaxiesRef = useRef<THREE.Group>(null);

  // Distant galaxies logic
  const [positions, colors, sizes] = useMemo(() => {
    const count = 4000;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const sz = new Float32Array(count);
    
    const colorChoices = [
      new THREE.Color('#254CFF'), // Cosmic blue
      new THREE.Color('#D946EF'), // Magenta
      new THREE.Color('#7047FF'), // Violet
      new THREE.Color('#FFD6A3')  // Warm
    ];

    let i = 0;
    
    // Create 3 distant galaxy clusters
    const clusters = [
      { center: new THREE.Vector3(-80, 40, -150), radius: 30, colorIdx: 0 },
      { center: new THREE.Vector3(100, 60, -200), radius: 45, colorIdx: 1 },
      { center: new THREE.Vector3(-40, -60, -180), radius: 25, colorIdx: 3 }
    ];

    clusters.forEach(cluster => {
      const clusterPoints = Math.floor(count / clusters.length);
      const baseColor = colorChoices[cluster.colorIdx];
      
      for (let j = 0; j < clusterPoints; j++) {
        // Logarithmic spiral distribution for tiny distant galaxies
        const r = Math.pow(Math.random(), 3) * cluster.radius;
        const theta = r * 0.5 + Math.random() * Math.PI * 2;
        
        pos[i * 3] = cluster.center.x + r * Math.cos(theta);
        pos[i * 3 + 1] = cluster.center.y + (Math.random() - 0.5) * (cluster.radius * 0.2); // flatten disk
        pos[i * 3 + 2] = cluster.center.z + r * Math.sin(theta);
        
        // Randomize color slightly around base
        const mixColor = colorChoices[Math.floor(Math.random() * colorChoices.length)];
        const finalColor = baseColor.clone().lerp(mixColor, Math.random() * 0.3);
        
        col[i * 3] = finalColor.r;
        col[i * 3 + 1] = finalColor.g;
        col[i * 3 + 2] = finalColor.b;
        
        // Tiny sizes
        sz[i] = Math.random() * 0.05 + 0.01;
        i++;
      }
    });

    return [pos, col, sz];
  }, []);

  useFrame((state) => {
    if (galaxiesRef.current) {
      // Extremely slow distant movement
      galaxiesRef.current.rotation.y = state.clock.elapsedTime * 0.0005;
    }
  });

  return (
    <group ref={galaxiesRef}>
      <points>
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
              float alpha = smoothstep(0.5, 0.1, d) * 0.6; // lower opacity
              gl_FragColor = vec4(vColor, alpha);
            }
          `}
        />
      </points>
    </group>
  );
}
