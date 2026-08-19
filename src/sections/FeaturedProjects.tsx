import { useState, lazy, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { featuredProjects } from '../data/projects';

const GeoWatchScene = lazy(() => import('../projects/GeoWatchScene'));
const GitGoScene = lazy(() => import('../projects/GitGoScene'));
const AashaScene = lazy(() => import('../projects/AashaScene'));

export default function FeaturedProjects() {
  const [activeProject, setActiveProject] = useState<string | null>(null);

  const renderScene = (id: string) => {
    if (activeProject !== id) return null;

    return (
      <div className="absolute inset-0 pointer-events-auto">
        <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
          <Suspense fallback={null}>
            {id === 'geowatch' && <GeoWatchScene />}
            {id === 'gitgo' && <GitGoScene />}
            {id === 'aasha' && <AashaScene />}
          </Suspense>
        </Canvas>
      </div>
    );
  };

  return (
    <section id="work" className="py-32 max-w-6xl mx-auto">
      <h2 className="text-3xl md:text-5xl font-display font-bold mb-20 flex items-center space-x-6">
        <span className="text-energy-cyan font-mono text-lg md:text-xl shrink-0">03.</span>
        <span>FEATURED WORK</span>
      </h2>
      
      <div className="space-y-32">
        {featuredProjects.map((project, index) => (
          <div key={project.id} className="relative group">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              {/* Project Content */}
              <div className={`lg:col-span-5 z-10 ${index % 2 !== 0 ? 'lg:order-2 lg:col-start-8' : 'lg:col-start-1'}`}>
                <div className="font-mono text-energy-cyan tracking-widest mb-4">
                  0{index + 1}
                </div>
                <h3 className="text-4xl font-display font-bold text-text-primary mb-6">
                  {project.title}
                </h3>
                
                <div className="p-6 md:p-8 bg-space-indigo border border-white/10 rounded-sm mb-6 relative overflow-hidden backdrop-blur-md">
                  <p className="text-lg text-text-secondary">
                    {project.description}
                  </p>
                </div>
                
                <ul className="flex flex-wrap gap-4 font-mono text-sm text-text-muted mb-8">
                  {project.technologies.map(tech => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
                
                <div className="grid grid-cols-2 gap-4 mb-8">
                  {project.metrics.map(metric => (
                    <div key={metric.label}>
                      <div className="font-display text-xl font-bold text-text-primary">{metric.value}</div>
                      <div className="font-mono text-xs text-text-muted">{metric.label}</div>
                    </div>
                  ))}
                </div>
                
                <button 
                  onClick={() => setActiveProject(activeProject === project.id ? null : project.id)}
                  className="text-energy-cyan font-mono tracking-widest hover:text-white transition-colors flex items-center space-x-2"
                >
                  <span>[ {activeProject === project.id ? 'CLOSE EXPERIENCE' : 'EXPLORE PROJECT'} ]</span>
                </button>
              </div>
              
              {/* 3D Scene Area */}
              <div className={`lg:col-span-7 h-96 lg:h-[600px] border border-white/5 bg-space-navy/50 flex items-center justify-center relative overflow-hidden ${index % 2 !== 0 ? 'lg:order-1 lg:col-start-1' : 'lg:col-start-6'}`}>
                {!activeProject || activeProject !== project.id ? (
                  <div className="text-text-muted font-mono text-sm tracking-widest text-center px-4">
                    [ {project.title.toUpperCase()} SYSTEM DORMANT ]<br/>
                    <span className="text-xs opacity-50">Click EXPLORE PROJECT to initialize</span>
                  </div>
                ) : (
                  renderScene(project.id)
                )}
              </div>
            </div>
            
            {/* Extended Case Study (Revealed when active) */}
            {activeProject === project.id && (
              <div className="mt-16 p-8 border border-white/10 bg-white/[0.02] animate-in slide-in-from-top-4 fade-in duration-500">
                <h4 className="text-2xl font-display text-text-primary mb-6">Engineering Case Study</h4>
                <p className="text-text-secondary max-w-3xl mb-8">
                  Full engineering breakdown mapping to the verified metrics (Problem, Architecture, Implementation, Results).
                  The 3D visualization above demonstrates the abstract conceptual systems involved.
                </p>
                <div className="flex gap-6 font-mono text-sm">
                  <a href={project.githubUrl} className="text-energy-cyan hover:text-white transition-colors">GITHUB REPOSITORY →</a>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
