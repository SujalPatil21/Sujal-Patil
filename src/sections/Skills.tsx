import { skillCategories } from '../data/skills';

export default function Skills() {
  return (
    <section id="skills" className="py-24 max-w-5xl mx-auto">
      <h2 className="text-3xl md:text-5xl font-display font-bold mb-16 flex items-center space-x-6">
        <span className="text-energy-cyan font-mono text-lg md:text-xl shrink-0">02.</span>
        <span>TECHNOLOGY</span>
      </h2>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {skillCategories.map((category) => (
          <div key={category.title} className="p-6 border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] hover:border-energy-cyan/30 transition-all duration-300 rounded-sm group">
            <h3 className="font-mono text-energy-cyan tracking-widest text-sm mb-6 uppercase">{category.title}</h3>
            <div className="flex flex-wrap gap-2">
              {category.skills.map(skill => (
                <span key={skill} className="px-3 py-1 text-sm bg-white/5 text-text-primary rounded-full group-hover:bg-energy-cyan/10 group-hover:text-energy-cyan transition-colors">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
