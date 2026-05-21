// import { useEffect, useRef } from 'react';

// export default function Hero() {
//   const heroRef = useRef(null);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             entry.target.classList.add('animate-fade-up');
//             entry.target.style.opacity = '1';
//           }
//         });
//       },
//       { threshold: 0.1 }
//     );

//     const elements = heroRef.current?.querySelectorAll('.reveal');
//     elements?.forEach((el) => observer.observe(el));
//     return () => observer.disconnect();
//   }, []);

//   return (
//     <section
//       id="hero"
//       ref={heroRef}
//       className="relative min-h-screen flex items-center justify-center overflow-hidden noise-bg"
//     >
//       {/* Background decorative elements */}
//       <div className="absolute inset-0 pointer-events-none">
//         <div className="absolute top-20 right-10 w-72 h-72 bg-rose/10 rounded-full blur-3xl animate-float" />
//         <div className="absolute bottom-20 left-10 w-96 h-96 bg-gold/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
//         <div className="absolute top-1/2 left-1/3 w-48 h-48 bg-blush/20 rounded-full blur-2xl animate-float" style={{ animationDelay: '1s' }} />
//         {/* Grid lines */}
//         <svg className="absolute inset-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
//           <defs>
//             <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
//               <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#1A1A2E" strokeWidth="1" />
//             </pattern>
//           </defs>
//           <rect width="100%" height="100%" fill="url(#grid)" />
//         </svg>
//       </div>

//       <div className="relative z-10 max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center">
//         {/* Text Content */}
//         <div className="space-y-6">
//           <div
//             className="reveal opacity-0 inline-flex items-center gap-2 bg-rose/10 text-rose text-sm font-medium px-4 py-2 rounded-full border border-rose/20"
//             style={{ animationDelay: '100ms' }}
//           >
//             <span className="w-2 h-2 bg-rose rounded-full animate-pulse" />
//             Available for new opportunities
//           </div>

//           <h1
//             className="reveal opacity-0 font-display text-5xl md:text-6xl lg:text-7xl font-black leading-tight"
//             style={{ animationDelay: '200ms' }}
//           >
//             Hi, I'm{' '}
//             <span className="text-gradient block">Rutuja</span>
//             <span className="text-charcoal/80 text-3xl md:text-4xl font-semibold block mt-1">
//               Jadhav
//             </span>
//           </h1>

//           <p
//             className="reveal opacity-0 font-body text-charcoal/60 text-lg leading-relaxed max-w-md"
//             style={{ animationDelay: '300ms' }}
//           >
//             Full Stack Developer specializing in{' '}
//             <span className="text-rose font-semibold">Java · Spring Boot</span> and{' '}
//             <span className="text-gold font-semibold">React · Next.js</span>.
//             Building enterprise-level applications with clean, scalable code.
//           </p>

//           <div
//             className="reveal opacity-0 flex flex-wrap gap-4 pt-2"
//             style={{ animationDelay: '400ms' }}
//           >
//             <a
//               href="#projects"
//               onClick={(e) => {
//                 e.preventDefault();
//                 document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
//               }}
//               className="bg-charcoal text-cream font-medium px-7 py-3.5 rounded-full hover:bg-rose transition-all duration-300 hover:shadow-xl hover:shadow-rose/20 hover:-translate-y-0.5"
//             >
//               View Projects
//             </a>
//             <a
//               href="#contact"
//               onClick={(e) => {
//                 e.preventDefault();
//                 document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
//               }}
//               className="border-2 border-charcoal text-charcoal font-medium px-7 py-3.5 rounded-full hover:bg-charcoal hover:text-cream transition-all duration-300 hover:-translate-y-0.5"
//             >
//               Contact Me
//             </a>
//           </div>

//           {/* Social Links */}
//           <div
//             className="reveal opacity-0 flex items-center gap-5 pt-2"
//             style={{ animationDelay: '500ms' }}
//           >
//             <a
//               href="https://github.com/Rutujaj1911"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="text-charcoal/50 hover:text-charcoal transition-colors duration-300 hover:-translate-y-0.5 inline-block"
//             >
//               <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
//                 <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
//               </svg>
//             </a>
//             <a
//               href="https://www.linkedin.com/in/rutuja-jadhav-9b9323243"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="text-charcoal/50 hover:text-charcoal transition-colors duration-300 hover:-translate-y-0.5 inline-block"
//             >
//               <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
//                 <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
//               </svg>
//             </a>
//             <a
//               href="mailto:rutujajadhav896@gmail.com"
//               className="text-charcoal/50 hover:text-rose transition-colors duration-300 hover:-translate-y-0.5 inline-block"
//             >
//               <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//                 <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
//                 <polyline points="22,6 12,13 2,6" />
//               </svg>
//             </a>
//           </div>
//         </div>

//         {/* Avatar / Visual */}
//         <div
//           className="reveal opacity-0 flex justify-center md:justify-end"
//           style={{ animationDelay: '300ms' }}
//         >
//           <div className="relative w-72 h-72 md:w-80 md:h-80">
//             {/* Decorative rings */}
//             <div className="absolute inset-0 rounded-full border-2 border-rose/20 animate-pulse" />
//             <div className="absolute inset-4 rounded-full border border-gold/20" />
//             {/* Main circle with initials */}
//             <div className="absolute inset-8 rounded-full bg-gradient-to-br from-rose to-gold/60 flex items-center justify-center shadow-2xl shadow-rose/20">
//               <div className="text-center text-cream">
//                 <div className="font-display text-7xl font-black leading-none">RJ</div>
//                 <div className="font-body text-xs tracking-[0.3em] uppercase mt-1 opacity-80">Full Stack Dev</div>
//               </div>
//             </div>
//             {/* Floating tech badges */}
//             <div className="absolute -top-2 -right-2 bg-cream shadow-lg shadow-charcoal/10 rounded-2xl px-3 py-2 text-xs font-mono font-semibold text-charcoal border border-charcoal/5 animate-float">
//               Java ☕
//             </div>
//             <div className="absolute -bottom-2 -left-2 bg-cream shadow-lg shadow-charcoal/10 rounded-2xl px-3 py-2 text-xs font-mono font-semibold text-charcoal border border-charcoal/5 animate-float" style={{ animationDelay: '1.5s' }}>
//               React ⚛️
//             </div>
//             <div className="absolute top-1/2 -right-8 bg-cream shadow-lg shadow-charcoal/10 rounded-2xl px-3 py-2 text-xs font-mono font-semibold text-charcoal border border-charcoal/5 animate-float" style={{ animationDelay: '0.8s' }}>
//               Spring 🍃
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Scroll indicator */}
//       <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-charcoal/40 text-xs tracking-widest uppercase animate-float">
//         <span>Scroll</span>
//         <div className="w-px h-8 bg-gradient-to-b from-charcoal/40 to-transparent" />
//       </div>
//     </section>
//   );
// }

import { useEffect, useRef } from 'react';

export default function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const els = heroRef.current?.querySelectorAll('.reveal');

    els?.forEach((el, i) => {
      setTimeout(() => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, 100 + i * 120);
    });
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background:
          'linear-gradient(135deg, #FAF7F2 0%, #F5EEE8 60%, #FAF0F4 100%)',
      }}
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-24 -right-24 w-[500px] h-[500px] rounded-full opacity-20"
          style={{
            background:
              'radial-gradient(circle, #C84B7A 0%, transparent 70%)',
          }}
        />

        <div
          className="absolute bottom-0 -left-24 w-[400px] h-[400px] rounded-full opacity-10"
          style={{
            background:
              'radial-gradient(circle, #D4A017 0%, transparent 70%)',
          }}
        />

        {/* Grid */}
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.025]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="grid"
              width="48"
              height="48"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 48 0 L 0 0 0 48"
                fill="none"
                stroke="#1A1A2E"
                strokeWidth="0.8"
              />
            </pattern>
          </defs>

          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Main */}
      <div className="relative z-10 max-w-7xl mx-auto py-24 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* LEFT CONTENT */}
          <div className="max-w-2xl">

            {/* Badge */}
            <div
              className="reveal inline-flex items-center gap-2 mb-6 border border-rose/25 text-rose text-xs font-semibold px-4 py-2 rounded-full tracking-wider uppercase"
              style={{
                opacity: 0,
                transform: 'translateY(20px)',
                transition: 'all 0.6s ease',
                background: 'rgba(200,75,122,0.06)',
              }}
            >
              <span className="w-1.5 h-1.5 bg-rose rounded-full animate-pulse" />
              Available for new opportunities
            </div>

            {/* Heading */}
            <h1
              className="reveal font-display font-black leading-[1.05] mb-4"
              style={{
                opacity: 0,
                transform: 'translateY(20px)',
                transition: 'all 0.6s ease',
                fontSize: 'clamp(2.6rem, 5vw, 4rem)',
              }}
            >
              <span className="text-charcoal block">
                Full Stack Java
              </span>

              <span
                className="block"
                style={{
                  background:
                    'linear-gradient(135deg, #C84B7A 0%, #D4A017 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Software Developer
              </span>
            </h1>

            {/* Name */}
            <p
              className="reveal font-body text-charcoal/50 text-lg font-medium mb-6 tracking-wide"
              style={{
                opacity: 0,
                transform: 'translateY(20px)',
                transition: 'all 0.6s ease',
              }}
            >
              Rutuja Jadhav &nbsp;·&nbsp; Mumbai &nbsp;·&nbsp; 2+
              Years Experience
            </p>

            {/* Description */}
            <p
              className="reveal font-body text-charcoal/65 text-base leading-relaxed mb-8 max-w-xl"
              style={{
                opacity: 0,
                transform: 'translateY(20px)',
                transition: 'all 0.6s ease',
              }}
            >
              I build{' '}
              <span className="text-charcoal font-semibold">
                production-grade enterprise systems
              </span>{' '}
              — from scalable{' '}
              <span className="text-rose font-semibold">
                Spring Boot REST APIs
              </span>{' '}
              to high-performance{' '}
              <span className="text-charcoal font-semibold">
                React &amp; Next.js
              </span>{' '}
              frontends. Currently delivering real-world business
              solutions at enterprise scale.
            </p>

            {/* Tech Stack */}
            <div
              className="reveal flex flex-wrap gap-2 mb-10"
              style={{
                opacity: 0,
                transform: 'translateY(20px)',
                transition: 'all 0.6s ease',
              }}
            >
              {[
                'Java',
                'Spring Boot',
                'React.js',
                'Next.js',
                'PostgreSQL',
                'REST APIs',
                'Microservices',
              ].map((t) => (
                <span
                  key={t}
                  className="font-mono text-xs font-medium text-charcoal/60 bg-charcoal/6 border border-charcoal/10 px-3 py-1.5 rounded-lg"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Buttons */}
            <div
              className="reveal flex flex-wrap gap-3 mb-10"
              style={{
                opacity: 0,
                transform: 'translateY(20px)',
                transition: 'all 0.6s ease',
              }}
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('projects')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 bg-charcoal text-cream font-semibold text-sm px-6 py-3 rounded-full hover:bg-rose transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-rose/20"
              >
                View My Work

                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('contact')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 border-2 border-charcoal/20 text-charcoal font-semibold text-sm px-6 py-3 rounded-full hover:border-charcoal hover:-translate-y-0.5 transition-all duration-300"
              >
                Get In Touch
              </a>
            </div>

            {/* Social */}
            <div
              className="reveal flex items-center gap-6"
              style={{
                opacity: 0,
                transform: 'translateY(20px)',
                transition: 'all 0.6s ease',
              }}
            >
              <a
                href="https://github.com/Rutujaj1911"
                target="_blank"
                rel="noopener noreferrer"
                className="text-charcoal/40 hover:text-charcoal transition-colors duration-300"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                </svg>
              </a>

              <a
                href="https://www.linkedin.com/in/rutuja-jadhav-9b9323243"
                target="_blank"
                rel="noopener noreferrer"
                className="text-charcoal/40 hover:text-charcoal transition-colors duration-300"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286z" />
                </svg>
              </a>

              <a
                href="mailto:rutujajadhav896@gmail.com"
                className="text-charcoal/40 hover:text-rose transition-colors duration-300"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </a>

              <div className="w-px h-5 bg-charcoal/15" />

              <span className="font-mono text-xs text-charcoal/35 tracking-wider">
                +91 8010233714
              </span>
            </div>
          </div>

          {/* RIGHT VISUAL */}
          <div
            className="reveal flex justify-center md:justify-end"
            style={{
              opacity: 0,
              transform: 'translateY(20px)',
              transition: 'all 0.6s ease',
            }}
          >
            <div className="relative w-72 h-72 md:w-80 md:h-80">

              {/* Rings */}
              <div className="absolute inset-0 rounded-full border-2 border-rose/20 animate-pulse" />

              <div className="absolute inset-4 rounded-full border border-[#D4A017]/20" />

              {/* Main Circle */}
              <div
                className="absolute inset-8 rounded-full flex items-center justify-center shadow-2xl"
                style={{
                  background:
                    'linear-gradient(135deg, #C84B7A 0%, #D4A017 100%)',
                  boxShadow: '0 20px 50px rgba(200,75,122,0.2)',
                }}
              >
                <div className="text-center text-white">
                  <div className="font-display text-7xl font-black leading-none">
                    RJ
                  </div>

                  <div className="text-[11px] tracking-[0.3em] uppercase mt-2 opacity-80">
                    Full Stack Dev
                  </div>
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute -top-2 -right-2 bg-white shadow-xl rounded-2xl px-3 py-2 text-xs font-mono font-semibold text-charcoal border border-charcoal/5 animate-float">
                Java ☕
              </div>

              <div
                className="absolute -bottom-2 -left-2 bg-white shadow-xl rounded-2xl px-3 py-2 text-xs font-mono font-semibold text-charcoal border border-charcoal/5 animate-float"
                style={{ animationDelay: '1.5s' }}
              >
                React ⚛️
              </div>

              <div
                className="absolute top-1/2 -right-8 bg-white shadow-xl rounded-2xl px-3 py-2 text-xs font-mono font-semibold text-charcoal border border-charcoal/5 animate-float"
                style={{ animationDelay: '0.8s' }}
              >
                Spring 🍃
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-charcoal/30 text-[10px] tracking-[0.2em] uppercase animate-float">
        <span>Scroll</span>

        <div className="w-px h-6 bg-gradient-to-b from-charcoal/30 to-transparent" />
      </div>
    </section>
  );
}