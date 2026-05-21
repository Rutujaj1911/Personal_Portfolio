// import { useEffect, useRef } from 'react';

// const experiences = [
//   {
//     title: 'Junior Software Developer',
//     company: 'Three Sixty Degree Solutions Pvt. Ltd.',
//     period: 'Apr 2025 – Present',
//     type: 'Current',
//     points: [
//       'Working on Enterprise-Level Jewellery Retail Management System — inventory, vendor, order, sales return, and POS billing workflows.',
//       'Developing RESTful APIs using Java and Spring Boot; implementing frontend features with Next.js and React.js.',
//       'Managing PostgreSQL databases — query writing, stored procedures, reporting, and API integration.',
//       'Collaborating across frontend, backend, and QA teams during development and deployment cycles.',
//     ],
//   },
//   {
//     title: 'Junior Software Developer',
//     company: 'Red Vinca Pvt. Ltd.',
//     period: 'May 2024 – Apr 2025',
//     type: 'Previous',
//     points: [
//       'Built and maintained Java Spring Boot backend services for jewellery retail operations.',
//       'Participated in database migration from JSF + PrimeFaces + MySQL to Spring Boot + PostgreSQL.',
//       'Developed REST APIs, integrated MySQL for query management, and contributed to full stack feature delivery.',
//     ],
//   },
// ];

// export default function Experience() {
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
//     <section id="experience" ref={sectionRef} className="py-24 bg-charcoal relative overflow-hidden">
//       <div className="absolute right-0 top-1/3 w-72 h-72 bg-gold/5 rounded-full blur-3xl pointer-events-none" />

//       <div className="max-w-6xl mx-auto px-6">
//         <div className="reveal" style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.7s ease' }}>
//           <p className="font-mono text-rose text-sm tracking-widest uppercase mb-3">03. Experience</p>
//           <h2 className="font-display text-4xl md:text-5xl font-bold text-cream mb-16">
//             Work History
//           </h2>
//         </div>

//         {/* Timeline */}
//         <div className="relative">
//           {/* Vertical line */}
//           <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-rose via-gold to-transparent" />

//           <div className="space-y-12">
//             {experiences.map((exp, i) => (
//               <div
//                 key={i}
//                 className="reveal relative pl-16 md:pl-20"
//                 style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.7s ease' }}
//               >
//                 {/* Timeline dot */}
//                 <div className="absolute left-4 md:left-5.5 top-2 w-5 h-5 rounded-full border-2 border-rose bg-charcoal flex items-center justify-center">
//                   <div className="w-2 h-2 rounded-full bg-rose" />
//                 </div>

//                 <div className="bg-cream/5 border border-cream/10 rounded-2xl p-7 hover:bg-cream/8 hover:border-rose/20 transition-all duration-300 hover:-translate-y-0.5">
//                   <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
//                     <div>
//                       <h3 className="font-display text-xl font-bold text-cream mb-1">
//                         {exp.title}
//                       </h3>
//                       <p className="font-body text-rose font-medium">{exp.company}</p>
//                     </div>
//                     <div className="text-right">
//                       <span className="inline-block font-mono text-xs text-cream/50 bg-cream/5 border border-cream/10 px-3 py-1.5 rounded-full">
//                         {exp.period}
//                       </span>
//                       {exp.type === 'Current' && (
//                         <div className="flex items-center justify-end gap-1.5 mt-2">
//                           <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
//                           <span className="text-green-400 text-xs font-medium">Current</span>
//                         </div>
//                       )}
//                     </div>
//                   </div>

//                   <ul className="space-y-3">
//                     {exp.points.map((point, j) => (
//                       <li key={j} className="flex items-start gap-3">
//                         <span className="text-gold mt-1.5 shrink-0">▹</span>
//                         <span className="font-body text-cream/60 text-sm leading-relaxed">{point}</span>
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }



import { useEffect, useRef } from 'react';

const modules = [
  'Purchase Order Management', 'Vendor Receipt & Management', 'Issue Receipt Processing',
  'Tagging & Labelling System', 'Sales Return Workflow', 'Customer Order Management',
  'POS Billing System', 'Inventory Management', 'Role-Based Access Control',
  'JWT Authentication', 'Report Generation', 'DB Migration (JSF+MySQL → Spring Boot+PostgreSQL)'
];

const responsibilities = [
  'Architect and develop RESTful APIs using Java and Spring Boot for enterprise jewellery retail operations serving live business clients.',
  'Build and maintain server-side rendered frontends using Next.js and React.js with Tailwind CSS.',
  'Design and optimize PostgreSQL and MySQL schemas — stored procedures, complex queries, reporting, and performance tuning.',
  'Executed full-stack database migration from JSF + PrimeFaces + MySQL to Spring Boot + PostgreSQL in production.',
  'Implement JWT-based authentication, role management, and session handling across the system.',
  'Collaborate across frontend, backend, and QA teams for continuous delivery and production deployments.',
];

export default function Experience() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.reveal').forEach((el, i) => {
            setTimeout(() => { el.style.opacity = '1'; el.style.transform = 'translateY(0)'; }, i * 100);
          });
        }
      });
    }, { threshold: 0.1 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="experience" ref={sectionRef} className="py-20" style={{ background: '#1A1A2E' }}>
      <div className="max-w-7xl mx-auto">
        <div className="reveal mb-12" style={{ opacity: 0, transform: 'translateY(24px)', transition: 'all 0.65s ease' }}>
          <p className="font-mono text-rose text-xs tracking-[0.2em] uppercase mb-2">03. Experience</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-cream">Work History</h2>
        </div>

        {/* Single unified experience card */}
        <div className="reveal relative" style={{ opacity: 0, transform: 'translateY(24px)', transition: 'all 0.65s ease' }}>
          {/* Timeline dot */}
          <div className="absolute left-0 top-6 w-4 h-4 rounded-full border-2 border-rose flex items-center justify-center" style={{ background: '#1A1A2E' }}>
            <div className="w-1.5 h-1.5 rounded-full bg-rose" />
          </div>
          <div className="absolute left-[7px] top-10 bottom-0 w-px bg-gradient-to-b from-rose/40 to-transparent" />

          <div className="ml-10 border border-cream/8 rounded-2xl p-7 hover:border-rose/20 transition-all duration-300"
            style={{ background: 'rgba(255,255,255,0.03)' }}>

            {/* Header */}
            <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
              <div>
                <h3 className="font-display text-xl font-bold text-cream mb-1">Software Developer — Full Stack</h3>
                <p className="text-rose font-semibold text-sm">Three Sixty Degree Solutions Pvt. Ltd.</p>
                <p className="text-cream/35 text-xs font-mono mt-0.5">Red Vinca (subsidiary brand) · May 2024 → Present</p>
              </div>
              <div className="flex flex-col items-end gap-1.5">
                <span className="font-mono text-xs text-cream/40 border border-cream/10 bg-cream/4 px-3 py-1 rounded-full">
                  May 2024 – Present
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-green-400 text-xs font-medium">Currently Working</span>
                </div>
              </div>
            </div>

            {/* Responsibilities */}
            <div className="mb-6">
              <p className="font-mono text-xs text-cream/35 uppercase tracking-widest mb-3">Responsibilities</p>
              <ul className="space-y-2.5">
                {responsibilities.map((r, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-rose mt-1 shrink-0 text-xs">▹</span>
                    <span className="font-body text-cream/65 text-sm leading-relaxed">{r}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Modules */}
            <div>
              <p className="font-mono text-xs text-cream/35 uppercase tracking-widest mb-3">Modules Delivered (Live Production)</p>
              <div className="flex flex-wrap gap-2">
                {modules.map(m => (
                  <span key={m} className="font-body text-xs text-cream/60 bg-rose/8 border border-rose/15 px-2.5 py-1 rounded-lg">
                    {m}
                  </span>
                ))}
              </div>
            </div>

            {/* Stack */}
            <div className="mt-5 pt-5 border-t border-cream/6 flex flex-wrap gap-2">
              {['Java', 'Spring Boot', 'Spring Security', 'Next.js', 'React.js', 'Tailwind CSS', 'PostgreSQL', 'MySQL', 'REST APIs', 'JWT Auth', 'Hibernate'].map(t => (
                <span key={t} className="font-mono text-xs text-cream/40 bg-cream/4 border border-cream/8 px-2.5 py-1 rounded-md">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}