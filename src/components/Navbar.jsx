import { useState, useEffect } from 'react';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = navLinks.map(l => l.href.replace('#', ''));
      for (const section of sections.reverse()) {
        const el = document.getElementById(section);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(section);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (href) => {
    setIsOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass shadow-sm py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <a
          href="#hero"
          onClick={() => handleLinkClick('#hero')}
          className="font-display text-xl font-bold text-charcoal tracking-tight"
        >
          RJ<span className="text-rose">.</span>
        </a>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => handleLinkClick(link.href)}
                className={`font-body text-sm font-medium transition-all duration-300 relative group ${
                  activeSection === link.href.replace('#', '')
                    ? 'text-rose'
                    : 'text-charcoal/70 hover:text-charcoal'
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1 left-0 h-0.5 bg-rose transition-all duration-300 ${
                    activeSection === link.href.replace('#', '')
                      ? 'w-full'
                      : 'w-0 group-hover:w-full'
                  }`}
                />
              </button>
            </li>
          ))}
          <li>
            <a
              href="mailto:rutujajadhav896@gmail.com"
              className="bg-rose text-cream text-sm font-medium px-5 py-2 rounded-full hover:bg-rose/90 transition-all duration-300 hover:shadow-lg hover:shadow-rose/20 hover:-translate-y-0.5"
            >
              Hire Me
            </a>
          </li>
        </ul>

        {/* Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2 z-50"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`block w-6 h-0.5 bg-charcoal transition-all duration-300 ${
              isOpen ? 'rotate-45 translate-y-2' : ''
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-charcoal transition-all duration-300 ${
              isOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-charcoal transition-all duration-300 ${
              isOpen ? '-rotate-45 -translate-y-2' : ''
            }`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute top-0 left-0 right-0 bg-cream/95 backdrop-blur-lg transition-all duration-500 ${
          isOpen ? 'h-screen opacity-100' : 'h-0 opacity-0 pointer-events-none'
        } overflow-hidden`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8 pb-16">
          {navLinks.map((link, i) => (
            <button
              key={link.href}
              onClick={() => handleLinkClick(link.href)}
              className={`font-display text-3xl font-bold text-charcoal hover:text-rose transition-all duration-300 ${
                isOpen ? 'animate-fade-up' : ''
              }`}
              style={{ animationDelay: `${i * 80}ms`, opacity: isOpen ? 1 : 0 }}
            >
              {link.label}
            </button>
          ))}
          <a
            href="mailto:rutujajadhav896@gmail.com"
            className="mt-4 bg-rose text-cream text-lg font-medium px-8 py-3 rounded-full hover:bg-rose/90 transition-all duration-300"
          >
            Hire Me
          </a>
        </div>
      </div>
    </nav>
  );
}
