import { otherProjects } from '../data/projects';

export default function OtherProjects() {
  return (
    <section id="other-work" className="py-24 max-w-6xl mx-auto">
      <h2 className="text-2xl md:text-4xl font-display font-bold mb-16 text-center">
        <span className="text-text-primary">OTHER NOTEWORTHY PROJECTS</span>
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {otherProjects.map((project) => (
          <div 
            key={project.id} 
            className="group relative flex flex-col justify-between p-6 md:p-8 bg-space-navy/50 border border-white/5 rounded-sm hover:border-energy-cyan/50 hover:bg-space-indigo/50 transition-all duration-300 backdrop-blur-sm"
          >
            <div>
              <div className="flex justify-between items-center mb-6">
                <div className="text-energy-cyan">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>
                </div>
                <div className="flex space-x-4 font-mono text-xs">
                  {project.githubUrl && (
                    <a href={project.githubUrl} className="text-text-muted hover:text-energy-cyan transition-colors">
                      [ GITHUB ]
                    </a>
                  )}
                  {project.demoUrl && (
                    <a href={project.demoUrl} className="text-text-muted hover:text-energy-cyan transition-colors">
                      [ DEMO ]
                    </a>
                  )}
                </div>
              </div>
              
              <h3 className="text-xl font-display font-bold text-text-primary mb-3 group-hover:text-energy-cyan transition-colors">
                {project.title}
              </h3>
              <p className="text-sm text-text-secondary mb-6 leading-relaxed">
                {project.description}
              </p>
            </div>
            
            <ul className="flex flex-wrap gap-3 font-mono text-xs text-text-muted mt-auto">
              {project.technologies.map(tech => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
