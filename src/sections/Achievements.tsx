import { achievements } from '../data/achievements';

export default function Achievements() {
  return (
    <section className="py-24 max-w-5xl mx-auto">
      <h2 className="text-2xl font-display font-bold mb-12 text-center text-text-primary">
        ACHIEVEMENTS
      </h2>
      
      <div className="grid md:grid-cols-3 gap-6">
        {achievements.map((item) => (
          <div key={item.id} className="p-6 border border-white/5 bg-white/[0.02] rounded-sm text-center flex flex-col justify-center items-center h-full">
            <h3 className="font-display font-bold text-text-primary mb-2">
              {item.title}
            </h3>
            {item.subtitle && (
              <p className="text-sm text-text-muted mb-2 font-mono">
                {item.subtitle}
              </p>
            )}
            {item.highlight && (
              <p className="text-energy-cyan font-mono tracking-widest mt-auto pt-4">
                {item.highlight}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
