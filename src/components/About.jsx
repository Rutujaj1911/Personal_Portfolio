import { useEffect, useRef } from 'react';

const metrics = [
  { value: '2+', label: 'Years Experience', sub: 'Full Stack Development' },
  { value: '20+', label: 'REST APIs Built', sub: 'Production Systems' },
  { value: '3+', label: 'Live Client Projects', sub: 'Enterprise Scale' },
  { value: '100%', label: 'Production Deployed', sub: 'Real Business Users' },
];

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.reveal').forEach((el, i) => {
            setTimeout(() => { el.style.opacity = '1'; el.style.transform = 'translateY(0)'; }, i * 130);
          });
        }
      });
    }, { threshold: 0.15 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-20" style={{ background: '#1A1A2E' }}>
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="reveal mb-12" style={{ opacity: 0, transform: 'translateY(24px)', transition: 'all 0.65s ease' }}>
          <p className="font-mono text-rose text-xs tracking-[0.2em] uppercase mb-2">01. About</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-cream">Who I Am</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Text block */}
          <div className="space-y-4">
            <p className="reveal font-body text-cream/75 text-base leading-relaxed"
              style={{ opacity: 0, transform: 'translateY(24px)', transition: 'all 0.65s ease' }}>
              I'm a <span className="text-cream font-semibold">Full Stack Java Developer</span> with over 2 years of hands-on experience
              building and shipping <span className="text-rose font-semibold">production-grade enterprise software</span> for real clients.
              Currently at <span className="text-rose font-semibold">Three Sixty Degree Solutions Pvt. Ltd.</span>
            </p>

            <p className="reveal font-body text-cream/75 text-base leading-relaxed"
              style={{ opacity: 0, transform: 'translateY(24px)', transition: 'all 0.65s ease' }}>
              I architect and deliver <span className="text-cream font-semibold">scalable backend systems</span> using
              <span className="text-blush font-medium"> Java &amp; Spring Boot</span> — REST APIs, Microservices architecture,
              JWT Authentication, Role-Based Access Control, stored procedures, query optimization, and
              large-scale <span className="text-blush font-medium">PostgreSQL / MySQL</span> database management.
            </p>

            <p className="reveal font-body text-cream/75 text-base leading-relaxed"
              style={{ opacity: 0, transform: 'translateY(24px)', transition: 'all 0.65s ease' }}>
              On the frontend, I build <span className="text-cream font-semibold">high-performance interfaces</span> with
              <span className="text-blush font-medium"> React.js &amp; Next.js</span> — server-side rendering,
              component architecture, Tailwind CSS, and seamless API integration.
            </p>

            <p className="reveal font-body text-cream/75 text-base leading-relaxed"
              style={{ opacity: 0, transform: 'translateY(24px)', transition: 'all 0.65s ease' }}>
              My work spans <span className="text-cream font-semibold">live production deployments</span> serving
              real business clients — including a full enterprise Jewellery Retail Management System covering
              Inventory, POS Billing, Vendor Management, Customer Orders, Reports, and complete
              DB Migration from legacy JSF + MySQL to Spring Boot + PostgreSQL.
            </p>

            <div className="reveal flex gap-3 pt-2" style={{ opacity: 0, transform: 'translateY(24px)', transition: 'all 0.65s ease' }}>
              <a href="mailto:rutujajadhav896@gmail.com"
                className="inline-flex items-center gap-2 bg-rose text-cream text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-rose/85 hover:-translate-y-0.5 transition-all duration-300 hover:shadow-lg hover:shadow-rose/25">
                Get in Touch
              </a>
              <a href="https://github.com/Rutujaj1911" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-cream/20 text-cream/65 text-sm font-medium px-5 py-2.5 rounded-full hover:border-cream/50 hover:text-cream hover:-translate-y-0.5 transition-all duration-300">
                GitHub Profile
              </a>
            </div>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-2 gap-3">
            {metrics.map((m, i) => (
              <div key={m.label}
                className="reveal border border-cream/8 rounded-xl p-5 hover:border-rose/30 hover:bg-cream/4 transition-all duration-300 hover:-translate-y-0.5"
                style={{ opacity: 0, transform: 'translateY(24px)', transition: 'all 0.65s ease', background: 'rgba(255,255,255,0.03)' }}>
                <div className="font-display text-3xl font-black mb-1"
                  style={{ background: 'linear-gradient(135deg, #C84B7A, #D4A017)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                  {m.value}
                </div>
                <div className="font-body text-cream/80 text-sm font-semibold leading-tight">{m.label}</div>
                <div className="font-body text-cream/35 text-xs mt-0.5">{m.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}