import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useGalaxyAssets } from './galaxyLoader';
import { galaxyConfig } from './galaxyConfig';
import { transition, getGalaxyRotationSpeed, dampLerp } from '../transitionController';

const galaxyVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const galaxyFragmentShader = /* glsl */ `
  uniform sampler2D uTexture;
  uniform float uOpacity;
  varying vec2 vUv;

  vec3 palette(float t) {
    vec3 c0 = vec3(1.0, 0.96, 0.84);   // 0.00 warm ivory     #FFF4D6
    vec3 c1 = vec3(1.0, 0.85, 0.60);   // 0.10 soft gold      #FFD89A
    vec3 c2 = vec3(1.0, 0.70, 0.60);   // 0.22 peach          #FFB39A
    vec3 c3 = vec3(1.0, 0.53, 0.72);   // 0.35 pink           #FF86B7
    vec3 c4 = vec3(0.94, 0.37, 0.66);  // 0.48 magenta        #F05FA8
    vec3 c5 = vec3(0.78, 0.36, 0.86);  // 0.62 violet         #C85CDB
    vec3 c6 = vec3(0.39, 0.42, 1.0);   // 0.78 blue           #636CFF
    vec3 c7 = vec3(0.30, 0.62, 1.0);   // 0.90 mid blue       #4C9DFF
    vec3 c8 = vec3(0.55, 0.80, 1.0);   // 1.00 cool blue      #8BCBFF

    t = clamp(t, 0.0, 1.0);
    if (t < 0.10) return mix(c0, c1, t / 0.10);
    if (t < 0.22) return mix(c1, c2, (t - 0.10) / 0.12);
    if (t < 0.35) return mix(c2, c3, (t - 0.22) / 0.13);
    if (t < 0.48) return mix(c3, c4, (t - 0.35) / 0.13);
    if (t < 0.62) return mix(c4, c5, (t - 0.48) / 0.14);
    if (t < 0.78) return mix(c5, c6, (t - 0.62) / 0.16);
    if (t < 0.90) return mix(c6, c7, (t - 0.78) / 0.12);
    return mix(c7, c8, (t - 0.90) / 0.10);
  }

  void main() {
    vec4 tex = texture2D(uTexture, vUv);
    float brightness = tex.r;

    // Luminance-driven color mapping: bright texture → warm, dim → cool
    // Invert so core (bright) maps to t=0 (warm) and edges (dim) map to t=1 (cool)
    float t = clamp(1.0 - brightness, 0.0, 1.0);

    // Contrast curve on t to spread the palette across the visible range
    t = t * t * (3.0 - 2.0 * t);

    vec3 tint = palette(t);

    // Slight core boost for luminous center
    float coreBoost = 1.0 + pow(max(0.0, 1.0 - t), 3.0) * 0.3;

    vec3 finalColor = tint * brightness * coreBoost;

    gl_FragColor = vec4(finalColor, brightness * uOpacity);
  }
`;

export default function GalaxyAsset() {
  const { nodes, galaxyTexture } = useGalaxyAssets();
  const ref = useRef<THREE.Group>(null);

  const galaxyShaderMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTexture: { value: galaxyTexture },
        uOpacity: { value: 0.6 },
      },
      vertexShader: galaxyVertexShader,
      fragmentShader: galaxyFragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.FrontSide,
    });
  }, [galaxyTexture]);

  useFrame((state, delta) => {
    if (!ref.current) return;

    const p = transition.progress;
    const rotationSpeed = getGalaxyRotationSpeed(p);
    ref.current.rotation.y -= rotationSpeed * delta;

    const parallaxStrength = Math.max(0, 1 - p * 2.5);
    const targetX = (state.pointer.x * galaxyConfig.parallaxFactor) * 0.1 * parallaxStrength;
    const targetY = (state.pointer.y * galaxyConfig.parallaxFactor) * 0.1 * parallaxStrength;

    ref.current.position.x = dampLerp(ref.current.position.x, targetX, 4, delta);
    ref.current.position.y = dampLerp(ref.current.position.y, galaxyConfig.position[1] + targetY, 4, delta);
  });

  const galaxyMesh = nodes.Galaxy as THREE.Mesh;

  return (
    <group
      position={galaxyConfig.position}
      rotation={galaxyConfig.rotation}
      scale={galaxyConfig.scale}
      ref={ref}
    >
      {galaxyMesh && (
        <mesh geometry={galaxyMesh.geometry} position={galaxyMesh.position} rotation={galaxyMesh.rotation}>
          <primitive object={galaxyShaderMaterial} attach="material" />
        </mesh>
      )}
    </group>
  );
}
