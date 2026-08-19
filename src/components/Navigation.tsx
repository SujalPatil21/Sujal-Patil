import { Link, useLocation } from 'react-router-dom';

export default function Navigation() {
  const location = useLocation();
  const isLandingPage = location.pathname === '/';

  if (isLandingPage) {
    // Hidden on landing page for complete immersion
    return null;
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 p-6 flex justify-between items-center bg-space-navy/50 backdrop-blur-sm border-b border-white/5">
      <Link to="/universe" className="text-xl font-display font-bold tracking-wider text-text-primary">
        SUJAL
      </Link>
      
      <div className="flex space-x-8 text-sm font-mono tracking-widest text-text-secondary">
        <a href="#about" className="hover:text-energy-cyan transition-colors">ABOUT</a>
        <a href="#work" className="hover:text-energy-cyan transition-colors">WORK</a>
        <a href="#experience" className="hover:text-energy-cyan transition-colors">EXPERIENCE</a>
        <a href="#contact" className="hover:text-energy-cyan transition-colors">CONTACT</a>
      </div>
    </nav>
  );
}
