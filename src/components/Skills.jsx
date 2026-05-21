import { useEffect, useRef } from 'react';

const skillGroups = [
  {
    category: 'Backend',
    icon: '⚙️',
    color: 'rose',
    skills: ['Java', 'Spring Boot', 'Spring MVC', 'Spring Security', 'Hibernate / JPA', 'REST APIs', 'Microservices'],
  },
  {
    category: 'Frontend',
    icon: '🎨',
    color: 'gold',
    skills: ['React.js', 'Next.js', 'JavaScript (ES6+)', 'HTML5 / CSS3', 'Tailwind CSS', 'Responsive Design'],
  },
  {
    category: 'Database',
    icon: '🗄️',
    color: 'sage',
    skills: ['PostgreSQL', 'MySQL', 'SQL Queries', 'Stored Procedures', 'DB Migration', 'Query Optimization'],
  },
  {
    category: 'Tools & DevOps',
    icon: '🛠️',
    color: 'blush',
    skills: ['Git & GitHub', 'Postman', 'Swagger', 'IntelliJ IDEA', 'VS Code', 'Eclipse'],
  },
];

const colorMap = {
  rose: 'border-rose/30 hover:border-rose/60 hover:bg-rose/5',
  gold: 'border-gold/30 hover:border-gold/60 hover:bg-gold/5',
  sage: 'border-sage/30 hover:border-sage/60 hover:bg-sage/5',
  blush: 'border-blush/30 hover:border-blush/60 hover:bg-blush/5',
};

const dotColorMap = {
  rose: 'bg-rose',
  gold: 'bg-gold',
  sage: 'bg-sage',
  blush: 'bg-blush',
};

const headerColorMap = {
  rose: 'text-rose',
  gold: 'text-gold',
  sage: 'text-sage',
  blush: 'text-blush',
};

export default function Skills() {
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
              }, i * 120);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="py-24 bg-cream relative overflow-hidden">
      <div className="absolute top-0 left-1/2 w-96 h-96 bg-rose/5 rounded-full blur-3xl -translate-x-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="reveal" style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.7s ease' }}>
          <p className="font-mono text-rose text-sm tracking-widest uppercase mb-3">02. Skills</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-charcoal mb-4">
            Technical Expertise
          </h2>
          <p className="font-body text-charcoal/50 text-lg mb-16 max-w-xl">
            Technologies and tools I work with to build full-stack solutions from concept to production.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {skillGroups.map((group, gi) => (
            <div
              key={group.category}
              className={`reveal border rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${colorMap[group.color]}`}
              style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.7s ease' }}
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl">{group.icon}</span>
                <h3 className={`font-display text-xl font-bold ${headerColorMap[group.color]}`}>
                  {group.category}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1.5 bg-charcoal/5 text-charcoal text-sm font-medium px-3 py-1.5 rounded-lg border border-charcoal/8 hover:bg-charcoal/10 transition-colors duration-200"
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${dotColorMap[group.color]}`} />
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
