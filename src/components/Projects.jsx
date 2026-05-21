// import { useEffect, useRef } from 'react';

// const projects = [
//   {
//     title: 'Jewellery Retail Management System',
//     subtitle: 'Enterprise Live Application',
//     badge: 'Live 🟢',
//     badgeColor: 'bg-green-500/10 text-green-400 border-green-500/20',
//     description:
//       'Enterprise-level retail management system for jewellery businesses — covering purchase orders, vendor receipts, issue receipts, tagging, sales returns, customer orders, and full inventory management.',
//     points: [
//       'Developed and integrated 20+ RESTful APIs using Java and Spring Boot.',
//       'Implemented frontend modules using Next.js, React.js, and Tailwind CSS.',
//       'Managed PostgreSQL & MySQL — query optimization, stored procedures, reporting.',
//       'Participated in database migration: JSF + PrimeFaces + MySQL → Spring Boot + PostgreSQL.',
//     ],
//     tech: ['Java', 'Spring Boot', 'Next.js', 'React.js', 'PostgreSQL', 'MySQL', 'Tailwind CSS', 'REST API'],
//     github: null,
//     color: 'rose',
//   },
//   {
//     title: 'Book My Show Application',
//     subtitle: 'Self-Learning Project',
//     badge: 'GitHub ✦',
//     badgeColor: 'bg-gold/10 text-gold border-gold/20',
//     description:
//       'A full-featured movie ticket booking system with robust backend services — covering end-to-end booking, cancellation, and theatre discovery workflows.',
//     points: [
//       'Built 15+ RESTful APIs for booking, cancellation, and theatre search.',
//       'Integrated Swagger UI for interactive API documentation.',
//       'Implemented seat selection, payment simulation, and booking management.',
//     ],
//     tech: ['Java', 'Spring Boot', 'JPA (Hibernate)', 'MySQL', 'Swagger', 'Postman'],
//     github: 'https://github.com/Rutujaj1911/Book-My-Show.git',
//     color: 'gold',
//   },
//   {
//     title: 'Student Result Management System',
//     subtitle: 'Self-Learning Project',
//     badge: 'GitHub ✦',
//     badgeColor: 'bg-blush/10 text-blush border-blush/20',
//     description:
//       'A Java desktop GUI application for managing student academic records, grades, and result dashboards — built with a clean admin/student dual interface.',
//     points: [
//       'Created full admin panel for managing student records and results.',
//       'Implemented student result dashboard with visual grade summary.',
//       'Built using Java Swing and AWT for desktop GUI interactions.',
//     ],
//     tech: ['Java', 'Swing', 'AWT', 'MySQL'],
//     github: 'https://github.com/Rutujaj1911/StudentResultManagementSystem.git',
//     color: 'blush',
//   },
// ];

// const colorMap = {
//   rose: 'hover:border-rose/40 group-hover:text-rose',
//   gold: 'hover:border-gold/40 group-hover:text-gold',
//   blush: 'hover:border-blush/40 group-hover:text-blush',
// };

// const accentColorMap = {
//   rose: 'text-rose',
//   gold: 'text-gold',
//   blush: 'text-blush',
// };

// const lineColorMap = {
//   rose: 'bg-rose',
//   gold: 'bg-gold',
//   blush: 'bg-blush',
// };

// export default function Projects() {
//   const sectionRef = useRef(null);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             entry.target.querySelectorAll('.reveal').forEach((el, i) => {
//               setTimeout(() => {
//                 el.style.opacity = '1';
//                 el.style.transform = 'translateY(0)';
//               }, i * 150);
//             });
//           }
//         });
//       },
//       { threshold: 0.1 }
//     );
//     if (sectionRef.current) observer.observe(sectionRef.current);
//     return () => observer.disconnect();
//   }, []);

//   return (
//     <section id="projects" ref={sectionRef} className="py-24 bg-cream relative overflow-hidden">
//       <div className="absolute bottom-0 right-0 w-80 h-80 bg-gold/8 rounded-full blur-3xl pointer-events-none" />

//       <div className="max-w-6xl mx-auto px-6">
//         <div className="reveal" style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.7s ease' }}>
//           <p className="font-mono text-rose text-sm tracking-widest uppercase mb-3">04. Projects</p>
//           <h2 className="font-display text-4xl md:text-5xl font-bold text-charcoal mb-4">
//             What I've Built
//           </h2>
//           <p className="font-body text-charcoal/50 text-lg mb-16 max-w-lg">
//             A selection of projects ranging from live enterprise applications to self-driven explorations.
//           </p>
//         </div>

//         <div className="grid md:grid-cols-1 lg:grid-cols-1 gap-8">
//           {projects.map((project, i) => (
//             <div
//               key={project.title}
//               className={`reveal group border border-charcoal/10 rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-charcoal/5 ${colorMap[project.color]}`}
//               style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.7s ease' }}
//             >
//               <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
//                 <div>
//                   <div className="flex items-center gap-3 mb-2">
//                     <span className={`inline-block text-xs font-mono font-semibold border px-3 py-1 rounded-full ${project.badgeColor}`}>
//                       {project.badge}
//                     </span>
//                     <span className="text-charcoal/30 text-xs font-body">{project.subtitle}</span>
//                   </div>
//                   <h3 className={`font-display text-2xl font-bold text-charcoal transition-colors duration-300 ${accentColorMap[project.color]}`}>
//                     {project.title}
//                   </h3>
//                 </div>
//                 {project.github && (
//                   <a
//                     href={project.github}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="flex items-center gap-2 text-sm text-charcoal/50 hover:text-charcoal font-medium border border-charcoal/15 hover:border-charcoal/30 px-4 py-2 rounded-full transition-all duration-300"
//                   >
//                     <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
//                       <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
//                     </svg>
//                     View Code
//                   </a>
//                 )}
//               </div>

//               <p className="font-body text-charcoal/60 text-sm leading-relaxed mb-5">
//                 {project.description}
//               </p>

//               {/* Top line accent */}
//               <div className={`w-10 h-0.5 mb-5 ${lineColorMap[project.color]}`} />

//               <ul className="space-y-2 mb-6">
//                 {project.points.map((point, j) => (
//                   <li key={j} className="flex items-start gap-2.5">
//                     <span className={`text-xs mt-1.5 shrink-0 ${accentColorMap[project.color]}`}>▹</span>
//                     <span className="font-body text-charcoal/60 text-sm leading-relaxed">{point}</span>
//                   </li>
//                 ))}
//               </ul>

//               <div className="flex flex-wrap gap-2">
//                 {project.tech.map((t) => (
//                   <span
//                     key={t}
//                     className="font-mono text-xs text-charcoal/50 bg-charcoal/5 px-2.5 py-1 rounded-md border border-charcoal/8"
//                   >
//                     {t}
//                   </span>
//                 ))}
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }



import { useEffect, useRef } from 'react';

const projects = [
  {
    title: 'Jewellery Retail Management System',
    badge: '🟢 Live Production',
    badgeStyle: { background: 'rgba(34,197,94,0.08)', color: '#4ade80', border: '1px solid rgba(34,197,94,0.2)' },
    client: 'Enterprise Client — Three Sixty Degree Solutions',
    description: 'End-to-end enterprise retail platform powering real jewellery businesses in production — managing entire business operations from inventory to billing.',
    highlights: [
      'Built 20+ REST APIs using Java & Spring Boot for all core business modules',
      'Implemented POS Billing, Inventory, Vendor & Customer Order workflows end-to-end',
      'JWT Authentication + Role-Based Access Control across all user types',
      'PostgreSQL schema design, stored procedures, reporting, and performance optimization',
      'Full DB migration: JSF + PrimeFaces + MySQL → Spring Boot + PostgreSQL in production',
      'Next.js + React.js frontend with server-side rendering and Tailwind CSS',
    ],
    modules: ['Inventory', 'POS Billing', 'Vendor Mgmt', 'Sales Return', 'Customer Orders', 'Reports', 'Tagging', 'Role Mgmt'],
    tech: ['Java', 'Spring Boot', 'Next.js', 'React.js', 'PostgreSQL', 'MySQL', 'JWT', 'Tailwind CSS'],
    github: null,
    accent: '#C84B7A',
  },
  {
    title: 'Book My Show Application',
    badge: '⚡ GitHub Project',
    badgeStyle: { background: 'rgba(212,160,23,0.08)', color: '#D4A017', border: '1px solid rgba(212,160,23,0.2)' },
    client: 'Self-Driven — Spring Boot Deep Dive',
    description: 'Full-featured movie ticket booking backend with comprehensive API coverage for booking, cancellation, seat management, and theatre discovery.',
    highlights: [
      '15+ REST APIs — booking, cancellation, theatre search, seat selection',
      'JPA / Hibernate ORM with optimized relational schema design',
      'Swagger UI for interactive API documentation and testing',
      'Modular service layer with proper exception handling and validation',
    ],
    modules: ['Booking', 'Cancellation', 'Theatre Search', 'Seat Management'],
    tech: ['Java', 'Spring Boot', 'JPA/Hibernate', 'MySQL', 'Swagger', 'Postman'],
    github: 'https://github.com/Rutujaj1911/Book-My-Show.git',
    accent: '#D4A017',
  },
  {
    title: 'Student Result Management System',
    badge: '⚡ GitHub Project',
    badgeStyle: { background: 'rgba(242,167,195,0.08)', color: '#F2A7C3', border: '1px solid rgba(242,167,195,0.2)' },
    client: 'Desktop Application — Java GUI',
    description: 'Java desktop application for managing academic records with dual-interface for administrators and students — full CRUD and result dashboard.',
    highlights: [
      'Admin panel — full CRUD for student records and academic results',
      'Student result dashboard with grade summary and visual reports',
      'Java Swing & AWT for responsive desktop GUI design',
      'MySQL backend with structured academic data management',
    ],
    modules: ['Admin Panel', 'Result Dashboard', 'Student Records', 'Grade Reports'],
    tech: ['Java', 'Swing', 'AWT', 'MySQL'],
    github: 'https://github.com/Rutujaj1911/StudentResultManagementSystem.git',
    accent: '#F2A7C3',
  },
];

export default function Projects() {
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
    }, { threshold: 0.08 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="py-20" style={{ background: '#FAF7F2' }}>
      <div className="max-w-7xl mx-auto">
        <div className="reveal mb-12" style={{ opacity: 0, transform: 'translateY(24px)', transition: 'all 0.65s ease' }}>
          <p className="font-mono text-rose text-xs tracking-[0.2em] uppercase mb-2">04. Projects</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-charcoal mb-2">What I've Built</h2>
          <p className="font-body text-charcoal/45 text-sm max-w-lg">
            From live enterprise applications serving real businesses to self-driven technical explorations.
          </p>
        </div>

        {/* Responsive grid: 1 col mobile → 2 col tablet → 3 col desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((p, i) => (
            <div key={p.title}
              className="reveal flex flex-col border border-charcoal/8 rounded-2xl overflow-hidden hover:-translate-y-1 hover:shadow-xl transition-all duration-300 bg-white"
              style={{ opacity: 0, transform: 'translateY(24px)', transition: 'all 0.65s ease' }}>

              {/* Top accent bar */}
              <div className="h-0.5 w-full" style={{ background: `linear-gradient(90deg, ${p.accent}, transparent)` }} />

              <div className="flex flex-col flex-1 p-6">
                {/* Badge + title */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-[10px] font-semibold px-2.5 py-1 rounded-full" style={p.badgeStyle}>
                      {p.badge}
                    </span>
                    {p.github && (
                      <a href={p.github} target="_blank" rel="noopener noreferrer"
                        className="text-charcoal/30 hover:text-charcoal transition-colors duration-200">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                        </svg>
                      </a>
                    )}
                  </div>
                  <h3 className="font-display text-base font-bold text-charcoal leading-snug mb-1">{p.title}</h3>
                  <p className="font-mono text-[10px] text-charcoal/35 uppercase tracking-wider">{p.client}</p>
                </div>

                {/* Description */}
                <p className="font-body text-charcoal/55 text-xs leading-relaxed mb-4">{p.description}</p>

                {/* Highlights */}
                <ul className="space-y-1.5 mb-4 flex-1">
                  {p.highlights.map((h, j) => (
                    <li key={j} className="flex items-start gap-2">
                      <span className="text-xs mt-0.5 shrink-0" style={{ color: p.accent }}>▹</span>
                      <span className="font-body text-charcoal/55 text-xs leading-relaxed">{h}</span>
                    </li>
                  ))}
                </ul>

                {/* Modules */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {p.modules.map(m => (
                    <span key={m} className="font-body text-[10px] font-medium px-2 py-0.5 rounded-md border"
                      style={{ color: p.accent, borderColor: `${p.accent}30`, background: `${p.accent}08` }}>
                      {m}
                    </span>
                  ))}
                </div>

                {/* Tech stack */}
                <div className="pt-4 border-t border-charcoal/6 flex flex-wrap gap-1.5">
                  {p.tech.map(t => (
                    <span key={t} className="font-mono text-[10px] text-charcoal/40 bg-charcoal/4 border border-charcoal/8 px-2 py-0.5 rounded">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}