import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import Navigation from './Navigation.tsx';
import SmoothScroll from './SmoothScroll';
import MainScene from '../three/MainScene';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const isLandingPage = location.pathname === '/';

  return (
    <SmoothScroll>
      <div className="relative min-h-screen text-text-primary overflow-hidden">
        {/* 3D Canvas Background */}
        <MainScene />
        
        <Navigation />
        
        <main className={`relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col min-h-screen ${isLandingPage ? 'justify-center items-center' : 'pt-24 pb-12'}`}>
          {children}
        </main>
      </div>
    </SmoothScroll>
  );
}
