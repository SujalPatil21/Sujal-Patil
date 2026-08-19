export default function Contact() {
  return (
    <section id="contact" className="py-32 max-w-4xl mx-auto text-center flex flex-col items-center justify-center min-h-[60vh]">
      <h2 className="text-sm md:text-base font-mono tracking-[0.2em] text-energy-cyan mb-4">
        06. WHAT'S NEXT?
      </h2>
      <h3 className="text-4xl md:text-6xl font-display font-bold text-text-primary mb-8">
        Get In Touch
      </h3>
      
      <p className="text-text-secondary max-w-lg mx-auto mb-16 text-lg">
        Whether you have a question or just want to say hi, my inbox is always open. 
        I'll try my best to get back to you!
      </p>
      <a 
        href="mailto:sujal.patil21@gmail.com"
        className="inline-block px-8 py-4 border border-energy-cyan/50 text-energy-cyan font-mono tracking-widest hover:bg-energy-cyan/10 transition-colors rounded-sm mb-24"
      >
        [ SAY HELLO ]
      </a>
      
      <div className="flex space-x-8 text-text-muted font-mono text-sm">
        <a href="https://github.com/SujalPatil21" className="hover:text-energy-cyan transition-colors flex items-center space-x-2">
          <span>GITHUB</span>
        </a>
        <a href="https://linkedin.com/in/sujal-patil" className="hover:text-energy-cyan transition-colors flex items-center space-x-2">
          <span>LINKEDIN</span>
        </a>
        <a href="/resume.pdf" className="hover:text-energy-cyan transition-colors flex items-center space-x-2">
          <span>RESUME</span>
        </a>
      </div>
      <div className="mt-32 text-xs font-mono text-text-muted">
        <p>SYSTEM INITIATED // 2026</p>
      </div>
    </section>
  );
}
