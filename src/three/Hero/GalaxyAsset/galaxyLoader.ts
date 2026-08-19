import { useGLTF, useTexture } from '@react-three/drei';

export const GALAXY_MODEL_PATH = '/assets/galaxy.glb';
export const GALAXY_TEXTURE_PATH = '/assets/glaxy.png';
export const SPHERE_TEXTURE_PATH = '/assets/qj.png';

export function useGalaxyAssets() {
  const { nodes, materials } = useGLTF(GALAXY_MODEL_PATH);
  
  const [galaxyTexture, sphereTexture] = useTexture([
    GALAXY_TEXTURE_PATH,
    SPHERE_TEXTURE_PATH
  ]);

  return { nodes, materials, galaxyTexture, sphereTexture };
}

// Preload assets to avoid popping
useGLTF.preload(GALAXY_MODEL_PATH);
useTexture.preload(GALAXY_TEXTURE_PATH);
useTexture.preload(SPHERE_TEXTURE_PATH);
