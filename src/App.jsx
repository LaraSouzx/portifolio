import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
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
  Smartphone,
} from 'lucide-react';
import avatarProfile from './assets/avatar profile.png';

const Navbar = () => (
  <nav className='fixed top-0 w-full z-50 px-6 lg:px-10 py-4 flex justify-between items-center backdrop-blur-md border-b border-white/10 bg-black/70'>
    <div className='text-xl font-bold tracking-tighter whitespace-nowrap'>
      <span className='text-neon-pink'>&lt;</span> Lara.dev <span className='text-neon-pink'>/&gt;</span>
    </div>

    <div className='hidden md:flex gap-8 text-xs uppercase tracking-[0.22em] font-light'>
      <a className='hover:text-neon-pink transition-colors' href='#about'>Sobre</a>
      <a className='hover:text-neon-pink transition-colors' href='#projects'>Projetos</a>
      <a className='hover:text-neon-pink transition-colors' href='#services'>Serviços</a>
      <a className='hover:text-neon-pink transition-colors' href='#contact'>Contato</a>
    </div>

    <a className='px-3 py-1.5 border border-neon-green text-neon-green text-xs tracking-wider font-semibold hover:bg-neon-green hover:text-black transition-all duration-300' href='#contact'>
      LET'S TALK
    </a>
  </nav>
);

const Hero = () => {
  const [text, setText] = useState('');
  const fullText = 'Transformo ideias em experiências digitais.';

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(interval);
    }, 45);

    return () => clearInterval(interval);
  }, []);

  return (
    <header className='relative min-h-screen flex flex-col justify-center items-center px-6 pt-24 overflow-hidden' id='home'>
      <div className='absolute top-1/4 left-1/4 w-96 h-96 bg-neon-purple/20 rounded-full blur-[120px] -z-10 animate-pulse-slow'></div>
      <div className='absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-pink/20 rounded-full blur-[120px] -z-10 animate-pulse-slow'></div>

      <div className='text-center max-w-4xl'>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className='text-neon-green mb-4 text-sm md:text-base font-semibold tracking-wider'
        >
          &gt; const Lara = "Frontend Developer"
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className='text-7xl md:text-8xl font-bold mb-6 tracking-tighter leading-none'
        >
          Lara<span className='text-neon-pink'>.</span>
        </motion.h1>

        <div className='h-10 md:h-12'>
          <p className='text-sm md:text-lg text-gray-400 font-light max-w-2xl mx-auto typing-cursor'>
            {text}
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className='mt-10 flex flex-col sm:flex-row gap-4 justify-center'
        >
          <a className='px-8 py-3 bg-gradient-to-r from-neon-pink to-neon-purple text-white text-sm font-bold rounded-sm hover:scale-105 transition-transform' href='#projects'>
            Ver Projetos
          </a>
          <a className='px-8 py-3 border border-white/20 hover:border-neon-pink text-white text-sm font-bold rounded-sm transition-all' href='#contact'>
            Contratar meus serviços
          </a>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className='absolute bottom-10 left-1/2 -translate-x-1/2 opacity-50 text-white'
      >
        <span className='text-lg'>↓</span>
      </motion.div>
    </header>
  );
};

const About = () => (
  <section className='py-20 px-6 max-w-6xl mx-auto' id='about'>
    <div className='grid md:grid-cols-2 gap-12 items-center'>
      <div className='relative flex justify-center isolate'>
        <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-neon-pink/20 rounded-full blur-[100px] z-0'></div>
        <motion.div
          whileInView={{ opacity: 1, x: 0 }}
          initial={{ opacity: 0, x: -50 }}
          viewport={{ once: true }}
          className='relative group w-full flex justify-center z-10'
        >
          <div className='w-full max-w-[360px] aspect-square bg-transparent rounded-2xl overflow-hidden'>
            <img src={avatarProfile} alt='Profile' className='w-full h-full object-cover rounded-xl' />
          </div>
        </motion.div>
      </div>

      <motion.div whileInView={{ opacity: 1, x: 0 }} initial={{ opacity: 0, x: 50 }}>
        <h2 className='text-4xl font-bold mb-8 tracking-tight'>
          <span className='text-neon-pink'>01.</span> Sobre Mim
        </h2>

        <p className='text-gray-400 leading-relaxed mb-6 text-lg'>
          Desenvolvedora Front-end com foco em <strong>criação de aplicativos mobile</strong> e desenvolvimento de interfaces web modernas utilizando React, React Native e TypeScript.
        </p>

        <p className='text-gray-400 leading-relaxed mb-10 text-lg'>
          Minha especialidade é transformar ideias em produtos digitais funcionais e intuitivos, unindo design estratégico e tecnologia de ponta para entregar a melhor experiência ao usuário.
        </p>

        <div className='grid grid-cols-2 gap-4'>
          <div className='p-6 glass-card rounded-lg flex flex-col items-start'>
            <h3 className='text-neon-green font-bold text-3xl mb-1'>2+</h3>
            <p className='text-sm font-bold text-gray-400 uppercase tracking-widest'>Anos de Exp.</p>
          </div>

          <div className='p-6 glass-card rounded-lg flex flex-col items-start'>
            <h3 className='text-neon-purple font-bold text-3xl mb-1 leading-none'>Especialista</h3>
            <p className='text-sm font-bold text-gray-400 uppercase tracking-widest'>Mobile</p>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

const Projects = () => {
  const projects = [
    {
      title: 'Moodly – Diário Emocional',
      tech: ['React', 'Firebase', 'Bootstrap'],
      desc: 'Aplicação web para registro de sentimentos com emojis e calendário interativo.',
    },
    {
      title: 'Fazenda Inteligente',
      tech: ['React Native', 'MQTT', 'Node.js'],
      desc: 'Sistema IoT mobile para monitoramento e controle de irrigação agrícola.',
    },
    {
      title: 'Sabedoria Divina',
      tech: ['React Native', 'TypeScript', 'Expo'],
      desc: 'Colaboração em app bíblico com IA e automações de fluxo de clientes.',
    },
  ];

  return (
    <section className='py-20 px-6 max-w-6xl mx-auto' id='projects'>
      <h2 className='text-4xl font-bold mb-12 tracking-tight'>Projetos Selecionados</h2>

      <div className='grid md:grid-cols-3 gap-8'>
        {projects.map((p, i) => (
          <motion.div key={i} whileHover={{ y: -10 }} className='glass-card p-0 rounded-xl group overflow-hidden'>
            <div className='h-40 bg-white/5 overflow-hidden relative'>
              <div className='absolute inset-0 bg-gradient-to-br from-neon-pink/15 via-white/10 to-neon-green/20 opacity-80' />
            </div>

            <div className='p-6'>
              <h3 className='text-xl font-bold mb-3 text-white'>{p.title}</h3>
              <p className='text-gray-400 text-sm leading-relaxed mb-6 min-h-[48px]'>{p.desc}</p>

              <div className='flex gap-2 flex-wrap mb-3'>
                {p.tech.map((t) => (
                  <span key={t} className='text-xs px-2 py-1 border border-white/20 rounded-full'>
                    {t}
                  </span>
                ))}
              </div>

              <div className='flex items-center justify-between text-[10px] text-white/80'>
                <span>DEMO ↗</span>
                <span>CODE ↗</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Services = () => (
  <section id='services' className='py-20 px-6 max-w-6xl mx-auto'>
    <h2 className='text-center text-4xl font-bold mb-4 tracking-tight'>&lt; O que eu faço? /&gt;</h2>
    <p className='text-center text-gray-500 text-sm mb-12 uppercase tracking-widest'>Soluções digitais com foco em performance e estética</p>

    <div className='grid md:grid-cols-3 gap-6'>
      <div className='glass-card rounded-lg p-8'>
        <Monitor className='text-neon-pink mb-4' size={22} />
        <h3 className='text-xl font-bold mb-4'>Criação de Websites Modernos</h3>
        <p className='text-gray-400 text-base leading-relaxed'>
          Desenvolvimento de sites responsivos, rápidos e otimizados para SEO utilizando as melhores práticas atuais.
        </p>
      </div>

      <div className='glass-card rounded-lg p-8'>
        <Smartphone className='text-neon-purple mb-4' size={22} />
        <h3 className='text-xl font-bold mb-4'>Desenvolvimento Mobile</h3>
        <p className='text-gray-400 text-base leading-relaxed'>
          Criação de aplicativos nativos de alta performance para Android e iOS com React Native e as melhores tecnologias.
        </p>
      </div>

      <div className='glass-card rounded-lg p-8'>
        <Braces className='text-neon-green mb-4' size={22} />
        <h3 className='text-xl font-bold mb-4'>Interfaces UI em React</h3>
        <p className='text-gray-400 text-base leading-relaxed'>
          Componentização inteligente e interfaces dinâmicas que encantam o usuário final.
        </p>
      </div>
    </div>
  </section>
);

const TechStack = () => {
  const stack = ['Java', 'JavaScript', 'React', 'React Native', 'SQL', 'HTML/CSS', 'Git', 'VS Code'];

  return (
    <section className='py-12 px-6 max-w-6xl mx-auto'>
      <p className='text-center text-sm uppercase tracking-[0.35em] text-gray-500 mb-8'>Tech Stack & Tools</p>

      <div className='flex flex-wrap items-center justify-center gap-3'>
        {stack.map((item) => (
          <span key={item} className='px-4 py-2 rounded-full border border-white/30 text-sm'>
            {item}
          </span>
        ))}
      </div>
    </section>
  );
};

const Workflow = () => {
  const steps = [
    { title: 'Problema', desc: 'Análise profunda dos desafios e objetivos do projeto.', icon: Search },
    { title: 'Solução', desc: 'Arquitetura de UI/UX e definição da stack tecnológica.', icon: Lightbulb },
    { title: 'Desenvolvimento', desc: 'Código limpo, escalável e focado em performance.', icon: Rocket },
    { title: 'Entrega', desc: 'Testes finais, deploy e acompanhamento de resultados.', icon: ClipboardCheck },
  ];

  return (
    <section className='py-20 px-6 max-w-6xl mx-auto'>
      <h2 className='text-center text-4xl font-bold mb-12'>Meu Workflow</h2>

      <div className='grid md:grid-cols-4 gap-8'>
        {steps.map((step, index) => {
          const Icon = step.icon;

          return (
            <div key={step.title} className='text-center'>
              <div className='w-14 h-14 rounded-full border border-white/20 flex items-center justify-center mx-auto mb-4 text-sm font-bold'>
                {String(index + 1).padStart(2, '0')}
              </div>
              <Icon className='mx-auto mb-3 text-white/80' size={22} />
              <h3 className='text-xl font-bold mb-2'>{step.title}</h3>
              <p className='text-sm text-gray-500'>{step.desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

const Contact = () => (
  <section className='py-20 px-6 max-w-6xl mx-auto' id='contact'>
    <div className='grid md:grid-cols-2 gap-10 items-start bg-gradient-to-b from-neon-purple/10 to-transparent rounded-2xl p-8'>
      <div>
        <h2 className='text-5xl font-bold mb-4 leading-tight'>
          Bora criar algo <span className='text-neon-pink'>incrível?</span>
        </h2>
        <p className='text-gray-400 mb-8 text-sm'>Estou disponível para novos projetos e colaborações freelance.</p>

        <a href='mailto:larasouzadev@gmail.com' className='inline-flex items-center gap-2 text-sm mb-5 hover:text-neon-green transition-colors'>
          <Mail size={16} /> larasouzadev@gmail.com
        </a>

        <div className='flex gap-3'>
          <a href='https://github.com/LaraSouzx' target='_blank' rel='noopener noreferrer' className='w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:text-neon-pink'>
            <Github size={15} />
          </a>
          <a href='https://www.linkedin.com/in/lara-souza-montenegro' target='_blank' rel='noopener noreferrer' className='w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:text-neon-pink'>
            <Linkedin size={15} />
          </a>
          <a href='#' className='w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:text-neon-pink'>
            <Code2 size={15} />
          </a>
        </div>
      </div>

      <form className='glass-card p-5 rounded-xl space-y-4'>
        <input placeholder='SEU NOME' className='w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-xs outline-none focus:border-neon-pink' />
        <input placeholder='E-MAIL' className='w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-xs outline-none focus:border-neon-pink' />
        <textarea rows={5} placeholder='MENSAGEM' className='w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-xs outline-none focus:border-neon-pink resize-none' />
        <button type='button' className='w-full py-3 text-sm font-bold rounded bg-gradient-to-r from-neon-pink to-neon-purple hover:opacity-90 transition-opacity'>
          Enviar Mensagem
        </button>
      </form>
    </div>
  </section>
);

const Footer = () => (
  <footer className='py-10 text-center text-sm tracking-[0.2em] text-gray-600 uppercase'>
    © 2024 Lara.dev | Crafted with &lt;/&gt; and code
  </footer>
);

const App = () => {
  return (
    <div className='bg-dark-bg min-h-screen text-white selection:bg-neon-pink selection:text-white font-mono overflow-x-hidden'>
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Services />
      <TechStack />
      <Workflow />
      <Contact />
      <Footer />
    </div>
  );
};

export default App;
