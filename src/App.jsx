import React, { useState, useEffect, useRef } from 'react';
import avatarImg from './assets/avatar profile.png';
import { motion, useInView } from 'framer-motion';
import {
  Github,
  Linkedin,
  Mail,
  Code2,
  Monitor,
  Braces,
  Search,
  Lightbulb,
  Rocket,
  ClipboardCheck,
  ExternalLink,
  Menu,
  X,
} from 'lucide-react';

/* ──────────────────────────────────────────────
   NAVBAR
────────────────────────────────────────────── */
const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className='fixed top-0 w-full z-50 px-6 lg:px-10 py-4 flex justify-between items-center backdrop-blur-md border-b border-white/10 bg-black/70'>
      <div className='text-xl font-bold tracking-tighter whitespace-nowrap'>
        <span className='text-neon-pink'>&lt;</span> Lara.dev{' '}
        <span className='text-neon-pink'>/&gt;</span>
      </div>

      {/* Desktop links */}
      <div className='hidden md:flex gap-8 text-[11px] uppercase tracking-[0.22em] font-light'>
        <a className='hover:text-neon-pink transition-colors' href='#about'>Sobre</a>
        <a className='hover:text-neon-pink transition-colors' href='#projects'>Projetos</a>
        <a className='hover:text-neon-pink transition-colors' href='#services'>Serviços</a>
        <a className='hover:text-neon-pink transition-colors' href='#contact'>Contato</a>
      </div>

      <a
        className='hidden md:inline-block px-4 py-2 border border-neon-green text-neon-green text-[10px] tracking-wider font-semibold hover:bg-neon-green hover:text-black transition-all duration-300'
        href='#contact'
      >
        LET'S TALK
      </a>

      {/* Mobile hamburger */}
      <button className='md:hidden text-white' onClick={() => setOpen(!open)}>
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>

      {/* Mobile menu */}
      {open && (
        <div className='absolute top-full left-0 w-full bg-black/95 border-b border-white/10 flex flex-col items-center gap-5 py-6 text-sm uppercase tracking-widest'>
          {['#about', '#projects', '#services', '#contact'].map((href) => (
            <a
              key={href}
              href={href}
              className='hover:text-neon-pink transition-colors'
              onClick={() => setOpen(false)}
            >
              {href.replace('#', '')}
            </a>
          ))}
          <a
            href='#contact'
            onClick={() => setOpen(false)}
            className='px-5 py-2 border border-neon-green text-neon-green text-[10px] tracking-wider font-semibold hover:bg-neon-green hover:text-black transition-all duration-300'
          >
            LET'S TALK
          </a>
        </div>
      )}
    </nav>
  );
};

/* ──────────────────────────────────────────────
   HERO
────────────────────────────────────────────── */
const PHRASES = [
  'Transformo ideias em experiências digitais.',
  'Interfaces modernas com React & Next.js.',
  'Design + Performance + Código limpo.',
];

const Hero = () => {
  const [text, setText] = useState('');
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const phrase = PHRASES[phraseIdx];
    let timeout;

    if (!deleting && charIdx <= phrase.length) {
      timeout = setTimeout(() => {
        setText(phrase.slice(0, charIdx));
        setCharIdx((c) => c + 1);
      }, 45);
    } else if (!deleting && charIdx > phrase.length) {
      timeout = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => {
        setText(phrase.slice(0, charIdx - 1));
        setCharIdx((c) => c - 1);
      }, 25);
    } else {
      setDeleting(false);
      setPhraseIdx((i) => (i + 1) % PHRASES.length);
    }

    return () => clearTimeout(timeout);
  }, [charIdx, deleting, phraseIdx]);

  return (
    <header
      className='relative min-h-screen flex flex-col justify-center items-center px-6 pt-24 overflow-hidden'
      id='home'
    >
      {/* Glow orbs */}
      <div className='absolute top-1/4 left-1/4 w-96 h-96 bg-neon-purple/20 rounded-full blur-[120px] -z-10 animate-pulse-slow' />
      <div className='absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-pink/20 rounded-full blur-[120px] -z-10 animate-pulse-slow' />

      <div className='text-center max-w-4xl'>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className='text-neon-green mb-4 text-sm md:text-base font-semibold tracking-wider'
        >
          &gt; const Lara = "Frontend Developer"
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className='text-7xl md:text-9xl font-bold mb-6 tracking-tighter leading-none'
        >
          Lara<span className='text-neon-pink'>.</span>
        </motion.h1>

        <div className='h-10 md:h-12 flex items-center justify-center'>
          <p className='text-sm md:text-xl text-gray-400 font-light max-w-2xl mx-auto typing-cursor'>
            {text}
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className='mt-10 flex flex-col sm:flex-row gap-4 justify-center'
        >
          <a
            className='px-8 py-4 bg-gradient-to-r from-neon-pink to-neon-purple text-white text-sm font-bold rounded-sm hover:scale-105 transition-transform'
            href='#projects'
          >
            Ver Projetos
          </a>
          <a
            className='px-8 py-4 border border-white/20 hover:border-neon-pink text-white text-sm font-bold rounded-sm transition-all'
            href='#contact'
          >
            Contratar meus serviços
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className='absolute bottom-10 left-1/2 -translate-x-1/2 opacity-50 text-white'
      >
        <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
          <path d='M19 14l-7 7m0 0l-7-7m7 7V3' strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' />
        </svg>
      </motion.div>
    </header>
  );
};

/* ──────────────────────────────────────────────
   ABOUT
────────────────────────────────────────────── */
const About = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className='py-24 px-6 max-w-6xl mx-auto' id='about' ref={ref}>
      <div className='grid md:grid-cols-2 gap-16 items-center'>
        {/* Image */}
        <motion.div
          whileInView={{ opacity: 1, x: 0 }}
          initial={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className='relative group flex justify-center'
        >
          {/* Neon glow behind the avatar */}
          <div className='absolute w-[360px] h-[360px] rounded-full bg-gradient-to-br from-neon-pink via-neon-purple to-neon-pink opacity-40 blur-3xl animate-pulse-slow -z-10' />
          <div className='absolute w-[420px] h-[420px] rounded-full bg-neon-purple/20 blur-[80px] -z-10' />

          {/* Avatar — transparent PNG from assets */}
          <img
            src={avatarImg}
            alt='Lara'
            className='relative w-[380px] h-[380px] object-contain group-hover:scale-105 transition-transform duration-700 ease-out drop-shadow-2xl'
          />
        </motion.div>



        {/* Text */}
        <motion.div
          whileInView={{ opacity: 1, x: 0 }}
          initial={{ opacity: 0, x: 50 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h2 className='text-3xl md:text-4xl font-bold mb-6 tracking-tight'>
            <span className='text-neon-pink'>01.</span> Sobre Mim
          </h2>

          <p className='text-gray-400 leading-relaxed mb-4 text-sm md:text-base'>
            Desenvolvedora Front-end apaixonada por transformar linhas de código em interfaces que
            proporcionam experiências digitais excepcionais. Com foco em creative coding, busco unir
            a estética visual e a performance técnica.
          </p>

          <p className='text-gray-400 leading-relaxed mb-8 text-sm md:text-base'>
            Minha missão é construir produtos digitais modernos, escaláveis e centrados no usuário,
            utilizando as tecnologias mais recentes do ecossistema JavaScript.
          </p>

          <div className='grid grid-cols-2 gap-4'>
            <div className='p-4 glass-card rounded-lg'>
              <h3 className='text-neon-green font-bold text-2xl'>3+</h3>
              <p className='text-[10px] text-gray-500 uppercase tracking-widest'>Anos de Exp.</p>
            </div>
            <div className='p-4 glass-card rounded-lg'>
              <h3 className='text-neon-purple font-bold text-2xl'>20+</h3>
              <p className='text-[10px] text-gray-500 uppercase tracking-widest'>Projetos</p>
            </div>
            <div className='p-4 glass-card rounded-lg'>
              <h3 className='text-neon-pink font-bold text-2xl'>∞</h3>
              <p className='text-[10px] text-gray-500 uppercase tracking-widest'>Café Bebido</p>
            </div>
            <div className='p-4 glass-card rounded-lg'>
              <h3 className='text-white font-bold text-2xl'>100%</h3>
              <p className='text-[10px] text-gray-500 uppercase tracking-widest'>Dedicação</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

/* ──────────────────────────────────────────────
   TECH STACK
────────────────────────────────────────────── */
const STACK = [
  'React', 'Next.js', 'TypeScript', 'Tailwind CSS',
  'Figma', 'Node.js', 'Git', 'VS Code', 'GSAP', 'Three.js',
];

const TechStack = () => (
  <section className='py-12 px-6 max-w-6xl mx-auto'>
    <p className='text-center text-[10px] uppercase tracking-[0.35em] text-gray-500 mb-8'>
      Tech Stack &amp; Tools
    </p>
    <div className='flex flex-wrap items-center justify-center gap-3'>
      {STACK.map((item) => (
        <motion.span
          key={item}
          whileHover={{ borderColor: '#ff007f', color: '#ff007f' }}
          className='px-4 py-2 rounded-full border border-white/30 text-xs cursor-default transition-colors'
        >
          {item}
        </motion.span>
      ))}
    </div>
  </section>
);

/* ──────────────────────────────────────────────
   PROJECTS
────────────────────────────────────────────── */
const PROJECTS = [
  {
    title: 'CyberUI Dashboard',
    tech: ['Next.js', 'Firebase', 'TailwindCSS'],
    desc: 'Interface futurista para gerenciamento de dados em tempo real com gráficos interativos e autenticação.',
    gradient: 'from-neon-pink/20 via-white/5 to-neon-purple/20',
    link: '#',
  },
  {
    title: 'Neon Store',
    tech: ['Next.js', 'Stripe', 'Prisma'],
    desc: 'Plataforma e-commerce de alta performance com checkout otimizado e animações fluidas.',
    gradient: 'from-neon-purple/20 via-white/5 to-neon-green/20',
    link: '#',
  },
  {
    title: 'Visionary Canvas',
    tech: ['Three.js', 'GSAP', 'WebGL'],
    desc: 'Experiência imersiva em 3D rodando diretamente no navegador com performance de alto nível.',
    gradient: 'from-neon-green/20 via-white/5 to-neon-pink/20',
    link: '#',
  },
];

const Projects = () => (
  <section className='py-24 px-6 max-w-6xl mx-auto' id='projects'>
    <motion.h2
      whileInView={{ opacity: 1, y: 0 }}
      initial={{ opacity: 0, y: 30 }}
      viewport={{ once: true }}
      className='text-4xl md:text-5xl font-bold mb-4 tracking-tight'
    >
      <span className='text-neon-pink'>02.</span> Projetos Selecionados
    </motion.h2>
    <p className='text-gray-500 text-xs mb-12 uppercase tracking-widest'>
      Alguns dos meus trabalhos recentes
    </p>

    <div className='grid md:grid-cols-3 gap-8'>
      {PROJECTS.map((p, i) => (
        <motion.div
          key={i}
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 40 }}
          transition={{ delay: i * 0.15 }}
          viewport={{ once: true }}
          whileHover={{ y: -10 }}
          className='glass-card rounded-xl group overflow-hidden'
        >
          {/* Thumbnail */}
          <div className='h-44 overflow-hidden relative'>
            <div className={`absolute inset-0 bg-gradient-to-br ${p.gradient} opacity-90`} />
            <div className='absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300'>
              <a
                href={p.link}
                className='flex items-center gap-1 text-xs border border-white/40 px-3 py-1.5 rounded hover:border-neon-pink transition-colors'
              >
                Ver projeto <ExternalLink size={12} />
              </a>
            </div>
          </div>

          <div className='p-5'>
            <h3 className='text-lg font-semibold mb-2'>{p.title}</h3>
            <p className='text-gray-400 text-xs mb-4 min-h-[52px] leading-relaxed'>{p.desc}</p>

            <div className='flex gap-2 flex-wrap mb-4'>
              {p.tech.map((t) => (
                <span key={t} className='text-[9px] px-2 py-0.5 border border-white/20 rounded-full text-gray-400'>
                  {t}
                </span>
              ))}
            </div>

            <div className='flex items-center justify-between text-[10px] text-white/60'>
              <a href={p.link} className='hover:text-neon-green transition-colors'>DEMO ↗</a>
              <a href={p.link} className='hover:text-neon-pink transition-colors'>CODE ↗</a>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  </section>
);

/* ──────────────────────────────────────────────
   SERVICES
────────────────────────────────────────────── */
const SERVICES = [
  {
    icon: Monitor,
    color: 'text-neon-pink',
    title: 'Criação de Websites Modernos',
    desc: 'Desenvolvimento de sites responsivos, rápidos e otimizados para SEO utilizando as melhores práticas atuais.',
  },
  {
    icon: Braces,
    color: 'text-neon-green',
    title: 'Interfaces UI em React',
    desc: 'Componentização inteligente e interfaces dinâmicas que encantam o usuário final.',
  },
  {
    icon: Code2,
    color: 'text-neon-purple',
    title: 'Consultoria Front-end',
    desc: 'Revisão de código, arquitetura de projetos e mentoria técnica para equipes de desenvolvimento.',
  },
  {
    icon: Rocket,
    color: 'text-white',
    title: 'Otimização de Performance',
    desc: 'Análise e otimização de métricas de performance, Core Web Vitals e experiência do usuário.',
  },
];

const Services = () => (
  <section id='services' className='py-24 px-6 max-w-6xl mx-auto'>
    <motion.h2
      whileInView={{ opacity: 1, y: 0 }}
      initial={{ opacity: 0, y: 30 }}
      viewport={{ once: true }}
      className='text-center text-4xl md:text-5xl font-bold mb-2 tracking-tight'
    >
      <span className='text-neon-pink'>&lt;</span> O que eu faço?{' '}
      <span className='text-neon-pink'>/&gt;</span>
    </motion.h2>
    <p className='text-center text-gray-500 text-xs mb-12 uppercase tracking-widest'>
      Soluções digitais com foco em performance e estética
    </p>

    <div className='grid md:grid-cols-2 gap-6'>
      {SERVICES.map((s, i) => {
        const Icon = s.icon;
        return (
          <motion.div
            key={i}
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 30 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
            className='glass-card rounded-xl p-8'
          >
            <Icon className={`${s.color} mb-4`} size={22} />
            <h3 className='text-xl font-semibold mb-3'>{s.title}</h3>
            <p className='text-gray-400 text-sm leading-relaxed'>{s.desc}</p>
          </motion.div>
        );
      })}
    </div>
  </section>
);

/* ──────────────────────────────────────────────
   WORKFLOW
────────────────────────────────────────────── */
const STEPS = [
  { title: 'Problema', desc: 'Análise profunda dos desafios e objetivos do projeto.', icon: Search },
  { title: 'Solução', desc: 'Arquitetura de UI/UX e definição da stack tecnológica.', icon: Lightbulb },
  { title: 'Desenvolvimento', desc: 'Código limpo, escalável e focado em performance.', icon: Rocket },
  { title: 'Entrega', desc: 'Testes finais, deploy e acompanhamento de resultados.', icon: ClipboardCheck },
];

const Workflow = () => (
  <section className='py-20 px-6 max-w-6xl mx-auto'>
    <motion.h2
      whileInView={{ opacity: 1, y: 0 }}
      initial={{ opacity: 0, y: 30 }}
      viewport={{ once: true }}
      className='text-center text-4xl font-bold mb-14'
    >
      Meu Workflow
    </motion.h2>

    <div className='grid md:grid-cols-4 gap-8'>
      {STEPS.map((step, index) => {
        const Icon = step.icon;
        return (
          <motion.div
            key={step.title}
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 30 }}
            transition={{ delay: index * 0.12 }}
            viewport={{ once: true }}
            className='text-center group'
          >
            <div className='w-12 h-12 rounded-full border border-white/20 flex items-center justify-center mx-auto mb-4 text-xs font-semibold group-hover:border-neon-pink transition-colors'>
              {String(index + 1).padStart(2, '0')}
            </div>
            <Icon className='mx-auto mb-3 text-white/80 group-hover:text-neon-pink transition-colors' size={18} />
            <h3 className='font-semibold mb-2'>{step.title}</h3>
            <p className='text-xs text-gray-500 leading-relaxed'>{step.desc}</p>
          </motion.div>
        );
      })}
    </div>
  </section>
);

/* ──────────────────────────────────────────────
   CONTACT
────────────────────────────────────────────── */
const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section className='py-24 px-6 max-w-6xl mx-auto' id='contact'>
      <div className='grid md:grid-cols-2 gap-12 items-start bg-gradient-to-b from-neon-purple/10 to-transparent rounded-2xl p-8'>
        {/* Left */}
        <motion.div
          whileInView={{ opacity: 1, x: 0 }}
          initial={{ opacity: 0, x: -40 }}
          viewport={{ once: true }}
        >
          <h2 className='text-4xl md:text-5xl font-bold mb-4 leading-tight'>
            <span className='text-neon-pink'>03.</span> Bora criar algo{' '}
            <span className='text-neon-pink'>incrível?</span>
          </h2>
          <p className='text-gray-400 mb-8 text-sm leading-relaxed'>
            Estou disponível para novos projetos e colaborações freelance. Vamos conversar sobre
            como posso ajudar a transformar sua ideia em realidade.
          </p>

          <a
            href='mailto:contato@lara.dev'
            className='inline-flex items-center gap-2 text-sm mb-6 hover:text-neon-green transition-colors'
          >
            <Mail size={16} /> contato@lara.dev
          </a>

          <div className='flex gap-3 mt-4'>
            {[
              { icon: Github, label: 'GitHub' },
              { icon: Linkedin, label: 'LinkedIn' },
              { icon: Code2, label: 'CodePen' },
            ].map(({ icon: Icon, label }) => (
              <a
                key={label}
                href='#'
                aria-label={label}
                className='w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-neon-pink hover:text-neon-pink transition-all duration-300'
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </motion.div>

        {/* Form */}
        <motion.form
          onSubmit={handleSubmit}
          whileInView={{ opacity: 1, x: 0 }}
          initial={{ opacity: 0, x: 40 }}
          viewport={{ once: true }}
          className='glass-card p-6 rounded-xl space-y-4'
        >
          <input
            name='name'
            value={form.name}
            onChange={handleChange}
            placeholder='SEU NOME'
            required
            className='w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-xs outline-none focus:border-neon-pink transition-colors placeholder-gray-600'
          />
          <input
            name='email'
            value={form.email}
            onChange={handleChange}
            placeholder='E-MAIL'
            type='email'
            required
            className='w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-xs outline-none focus:border-neon-pink transition-colors placeholder-gray-600'
          />
          <textarea
            name='message'
            value={form.message}
            onChange={handleChange}
            rows={5}
            placeholder='MENSAGEM'
            required
            className='w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-xs outline-none focus:border-neon-pink transition-colors resize-none placeholder-gray-600'
          />
          <button
            type='submit'
            className='w-full py-3 text-sm font-bold rounded bg-gradient-to-r from-neon-pink to-neon-purple hover:opacity-90 transition-opacity'
          >
            {sent ? '✓ Mensagem Enviada!' : 'Enviar Mensagem'}
          </button>
        </motion.form>
      </div>
    </section>
  );
};

/* ──────────────────────────────────────────────
   FOOTER
────────────────────────────────────────────── */
const Footer = () => (
  <footer className='py-10 text-center text-[10px] tracking-[0.2em] text-gray-600 uppercase border-t border-white/5'>
    © {new Date().getFullYear()} Lara.dev | Crafted with &lt;/&gt; and ☕
  </footer>
);

/* ──────────────────────────────────────────────
   APP ROOT
────────────────────────────────────────────── */
const App = () => (
  <div className='bg-dark-bg min-h-screen text-white selection:bg-neon-pink selection:text-white font-mono overflow-x-hidden'>
    <Navbar />
    <Hero />
    <About />
    <TechStack />
    <Projects />
    <Services />
    <Workflow />
    <Contact />
    <Footer />
  </div>
);

export default App;
