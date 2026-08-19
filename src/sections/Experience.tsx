import { experiences } from '../data/experience';

export default function Experience() {
  return (
    <section id="experience" className="py-24 max-w-4xl mx-auto border-t border-white/5 mt-32">
      <h2 className="text-3xl md:text-5xl font-display font-bold mb-16 flex items-center space-x-6">
        <span className="text-energy-cyan font-mono text-lg md:text-xl shrink-0">04.</span>
        <span>EXPERIENCE</span>
      </h2>
      
      <div className="space-y-16">
        {experiences.map((exp) => (
          <div key={exp.id} className="relative pl-8 md:pl-0">
            {/* Timeline decorative line for desktop */}
            <div className="hidden md:block absolute left-0 top-0 bottom-0 w-px bg-white/10" />
            
            <div className="md:grid md:grid-cols-12 md:gap-8">
              <div className="md:col-span-3 mb-4 md:mb-0">
                <div className="font-mono text-text-muted text-sm sticky top-24">
                  {exp.period}
                </div>
              </div>
              
              <div className="md:col-span-9 relative">
                {/* Timeline dot */}
                <div className="hidden md:block absolute -left-[2.1rem] top-1.5 w-2 h-2 rounded-full bg-energy-cyan" />
                <div className="hidden md:block absolute -left-[2.35rem] top-0.5 w-4 h-4 rounded-full border border-energy-cyan/30" />
                
                <h3 className="text-2xl font-display font-bold text-text-primary mb-2">
                  {exp.role}
                </h3>
                <div className="text-lg font-mono text-energy-cyan mb-6">
                  {exp.company}
                </div>
                
                <ul className="space-y-4 text-text-secondary">
                  {exp.highlights.map((highlight, index) => (
                    <li key={index} className="flex space-x-3">
                      <span className="text-energy-cyan/50 mt-1">▹</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
