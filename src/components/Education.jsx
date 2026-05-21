import { useEffect, useRef } from 'react';

export default function Education() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
              }, i * 150);
            });
          }
        });
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const coursework = [
    'Object Oriented Programming',
    'Data Structures & Algorithms',
    'Operating Systems',
    'Database Management Systems',
  ];

  return (
    <section id="education" ref={sectionRef} className="py-24 bg-charcoal relative overflow-hidden">
      <div className="absolute left-1/4 top-0 w-80 h-80 bg-blush/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        <div className="reveal" style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.7s ease' }}>
          <p className="font-mono text-rose text-sm tracking-widest uppercase mb-3">05. Education</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-cream mb-16">
            Academic Background
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* Degree Card */}
          <div
            className="reveal bg-cream/5 border border-cream/10 rounded-2xl p-8 hover:border-rose/30 hover:bg-cream/8 transition-all duration-300 hover:-translate-y-1"
            style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.7s ease' }}
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-rose/10 border border-rose/20 flex items-center justify-center text-xl shrink-0">
                🎓
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-cream">BSc Computer Science</h3>
                <p className="text-rose font-medium mt-0.5">Viva College, Mumbai</p>
                <p className="text-cream/40 text-sm font-mono mt-0.5">Graduated June 2022</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-gold/5 border border-gold/15 rounded-xl">
              <div className="text-center">
                <div className="font-display text-3xl font-black text-gradient">8.5</div>
                <div className="text-cream/40 text-xs font-body mt-0.5">CGPA</div>
              </div>
              <div className="w-px h-10 bg-cream/10" />
              <p className="text-cream/50 text-sm font-body">
                Graduated with distinction in Computer Science with strong foundations in programming and systems.
              </p>
            </div>
          </div>

          {/* Coursework */}
          <div
            className="reveal space-y-4"
            style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.7s ease' }}
          >
            <h4 className="font-display text-lg font-semibold text-cream/70 mb-5">
              Core Coursework
            </h4>
            {coursework.map((course, i) => (
              <div
                key={course}
                className="flex items-center gap-4 p-4 bg-cream/5 border border-cream/10 rounded-xl hover:border-gold/20 hover:bg-cream/8 transition-all duration-300"
              >
                <span className="w-7 h-7 rounded-lg bg-gold/10 border border-gold/20 flex items-center justify-center text-gold text-xs font-mono font-bold shrink-0">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="font-body text-cream/70">{course}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
