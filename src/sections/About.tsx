export default function About() {
  return (
    <section id="about" className="py-24 max-w-4xl mx-auto">
      <h2 className="text-3xl md:text-5xl font-display font-bold mb-12 flex items-center space-x-6">
        <span className="text-energy-cyan font-mono text-lg md:text-xl shrink-0">01.</span>
        <span>ABOUT</span>
      </h2>
      
      <div className="grid md:grid-cols-2 gap-12 text-lg text-text-secondary leading-relaxed">
        <div className="space-y-6">
          <p>
            I am a Computer Science Engineering student focused on building robust, scalable software systems. 
            My expertise lies in backend architecture and responsive frontend development.
          </p>
          <p>
            With a strong foundation in Java, Spring Boot, and PostgreSQL, I specialize in crafting REST APIs, 
            real-time WebSockets, and efficient database architectures.
          </p>
        </div>
        <div className="p-8 border border-white/5 bg-white/[0.02] rounded-sm relative group overflow-hidden">
          {/* Subtle decoration */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-energy-cyan/5 rounded-full blur-3xl group-hover:bg-energy-cyan/10 transition-colors duration-500" />
          
          <h3 className="font-mono text-energy-cyan tracking-widest mb-4 text-sm">CORE FOCUS</h3>
          <ul className="space-y-3 font-mono text-sm text-text-primary">
            <li className="flex items-center space-x-2">
              <span className="text-energy-cyan">▸</span> <span>Backend Engineering</span>
            </li>
            <li className="flex items-center space-x-2">
              <span className="text-energy-cyan">▸</span> <span>Systems Architecture</span>
            </li>
            <li className="flex items-center space-x-2">
              <span className="text-energy-cyan">▸</span> <span>Real-time Communication</span>
            </li>
            <li className="flex items-center space-x-2">
              <span className="text-energy-cyan">▸</span> <span>Full-stack Development</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
