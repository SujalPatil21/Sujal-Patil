import { Suspense, lazy } from 'react';
import { Canvas } from '@react-three/fiber';
import { useLocation } from 'react-router-dom';
import Universe3D from './Universe3D';
import { useAppStore } from '../hooks/useAppStore';

import GalaxyAsset from './Hero/GalaxyAsset/GalaxyAsset';
import AmbientStars from './Hero/AmbientStars';
import HeroCamera from './Hero/HeroCamera';

// Lazy load the wormhole so it doesn't block initial rendering
const Wormhole = lazy(() => import('./Transition/Wormhole'));

export default function MainScene() {
  const location = useLocation();
  const { sceneState } = useAppStore();
  
  const isLanding = sceneState === 'landing' || sceneState === 'transitioning';
  const isUniverse = location.pathname === '/universe' && sceneState === 'universe';

  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas 
        dpr={[1, 1.5]} // Capped DPR for performance
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#010209']} />
        <fog attach="fog" args={['#010209', 60, 120]} />
        
        {isLanding && <HeroCamera />}
        
        <Suspense fallback={null}>
          {isLanding && (
            <>
              <GalaxyAsset />
              <AmbientStars count={1500} />
              
              {/* Only mount Wormhole during transition */}
              {sceneState === 'transitioning' && <Wormhole />}
            </>
          )}
          
          {isUniverse && <Universe3D />}
        </Suspense>
      </Canvas>
    </div>
  );
}
