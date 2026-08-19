import { useAppStore } from '../hooks/useAppStore';
import About from './About';
import Skills from './Skills';
import FeaturedProjects from './FeaturedProjects';
import OtherProjects from './OtherProjects';
import Experience from './Experience';
import Achievements from './Achievements';
import Contact from './Contact';

export default function Universe() {
  const { activeDestination, setActiveDestination } = useAppStore();

  const handleBack = () => setActiveDestination(null);

  return (
    <div className="relative z-10 w-full h-full min-h-screen pt-24 pointer-events-none">
      
      {/* 
        The pointer-events-none on the wrapper ensures we can click through to the 3D Canvas.
        We re-enable pointer-events-auto on the actual DOM content so it can be interacted with.
      */}

      {!activeDestination && (
        <div className="pointer-events-auto text-center p-8 bg-space-navy/40 backdrop-blur-sm rounded-lg border border-energy-cyan/20 max-w-md mx-auto mt-20">
          <h2 className="text-xl font-mono text-energy-cyan tracking-widest mb-4">VAST SPACE ENVIRONMENT</h2>
          <p className="text-text-secondary">
            [ You have entered the universe. Explore the destinations using the 3D nodes. ]
          </p>
        </div>
      )}

      {activeDestination && (
        <div className="pointer-events-auto bg-space-navy/90 min-h-[80vh] backdrop-blur-md border border-white/5 p-6 md:p-12 mt-12 rounded-lg relative max-w-6xl mx-auto animate-in fade-in zoom-in-95 duration-500">
          <button 
            onClick={handleBack}
            className="absolute top-6 left-6 text-energy-cyan font-mono tracking-widest text-sm hover:text-white transition-colors"
          >
            ← BACK TO SYSTEM
          </button>
          
          <div className="pt-12">
            {activeDestination === 'about' && <About />}
            {activeDestination === 'skills' && <Skills />}
            {activeDestination === 'work' && <FeaturedProjects />}
            {activeDestination === 'other' && <OtherProjects />}
            {activeDestination === 'experience' && <Experience />}
            {activeDestination === 'achievements' && <Achievements />}
            {activeDestination === 'contact' && <Contact />}
          </div>
        </div>
      )}
    </div>
  );
}
