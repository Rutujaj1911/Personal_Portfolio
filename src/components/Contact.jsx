import { useEffect, useRef } from 'react';

const contactInfo = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
    label: 'Email',
    value: 'rutujajadhav896@gmail.com',
    href: 'mailto:rutujajadhav896@gmail.com',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.6a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 3h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10.6a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
    label: 'Phone',
    value: '+91 8010233714',
    href: 'tel:+918010233714',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
    label: 'LinkedIn',
    value: 'rutuja-jadhav-9b9323243',
    href: 'https://www.linkedin.com/in/rutuja-jadhav-9b9323243',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
    label: 'GitHub',
    value: 'github.com/Rutujaj1911',
    href: 'https://github.com/Rutujaj1911',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    label: 'Location',
    value: 'Virar, Maharashtra, India',
    href: null,
  },
];

export default function Contact() {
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
    <section id="contact" ref={sectionRef} className="py-24 bg-cream relative overflow-hidden">
      <div className="absolute left-0 bottom-0 w-96 h-96 bg-rose/6 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute right-0 top-0 w-72 h-72 bg-gold/6 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        <div className="reveal text-center mb-16" style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.7s ease' }}>
          <p className="font-mono text-rose text-sm tracking-widest uppercase mb-3">06. Contact</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-charcoal mb-4">
            Let's Work Together
          </h2>
          <p className="font-body text-charcoal/50 text-lg max-w-xl mx-auto">
            I'm open to new opportunities — whether it's a full-time role, freelance project, or just a conversation. Feel free to reach out!
          </p>
        </div>

        {/* CTA Card */}
        <div
          className="reveal bg-charcoal rounded-3xl p-10 md:p-14 text-center mb-12 relative overflow-hidden"
          style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.7s ease' }}
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-rose/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-gold/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10">
            <div className="font-display text-cream/30 text-6xl mb-4">"</div>
            <p className="font-display text-cream text-2xl md:text-3xl font-semibold mb-8 leading-snug max-w-2xl mx-auto">
              Ready to bring your ideas to life with clean, scalable code.
            </p>
            <a
              href="mailto:rutujajadhav896@gmail.com"
              className="inline-flex items-center gap-3 bg-rose text-cream font-semibold px-8 py-4 rounded-full hover:bg-rose/90 hover:-translate-y-1 hover:shadow-2xl hover:shadow-rose/30 transition-all duration-300 text-lg"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              Say Hello
            </a>
          </div>
        </div>

        {/* Contact Info Grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {contactInfo.map((info, i) => (
            <div
              key={info.label}
              className="reveal"
              style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.7s ease' }}
            >
              {info.href ? (
                <a
                  href={info.href}
                  target={info.href.startsWith('http') ? '_blank' : undefined}
                  rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="flex items-center gap-4 p-5 border border-charcoal/10 rounded-2xl hover:border-rose/30 hover:bg-rose/3 hover:-translate-y-0.5 transition-all duration-300 group"
                >
                  <span className="text-charcoal/40 group-hover:text-rose transition-colors duration-300 shrink-0">
                    {info.icon}
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-mono text-charcoal/40 uppercase tracking-wider mb-0.5">{info.label}</div>
                    <div className="text-sm font-medium text-charcoal/70 group-hover:text-charcoal transition-colors duration-300 truncate">
                      {info.value}
                    </div>
                  </div>
                </a>
              ) : (
                <div className="flex items-center gap-4 p-5 border border-charcoal/10 rounded-2xl">
                  <span className="text-charcoal/40 shrink-0">{info.icon}</span>
                  <div className="min-w-0">
                    <div className="text-xs font-mono text-charcoal/40 uppercase tracking-wider mb-0.5">{info.label}</div>
                    <div className="text-sm font-medium text-charcoal/70 truncate">{info.value}</div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
