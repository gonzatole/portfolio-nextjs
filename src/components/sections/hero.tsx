'use client';

import { motion, type Variants } from 'framer-motion';
import { ArrowDown, Github, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

// Tecnologías que flotan en la sección hero como badges decorativos
const techBadges = ['Angular', 'React', 'Node.js', 'TypeScript', 'Python', 'PostgreSQL', 'Next.js', 'NgRx'];

// Variantes de animación Framer Motion para entrada escalonada
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export function Hero() {
  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
    >
      {/* Fondo con gradiente animado */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/5" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-6"
        >
          {/* Badge de disponibilidad */}
          <motion.div variants={itemVariants}>
            <Badge variant="outline" className="px-4 py-1 text-sm border-primary/50 text-primary">
              🟢 Disponible para proyectos freelance
            </Badge>
          </motion.div>

          {/* Saludo */}
          <motion.p variants={itemVariants} className="text-lg text-muted-foreground">
            Hola, soy
          </motion.p>

          {/* Nombre con gradiente */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl sm:text-7xl font-black tracking-tight"
          >
            <span className="bg-gradient-to-r from-primary via-blue-500 to-violet-500 bg-clip-text text-transparent">
              Gonzalo
            </span>
          </motion.h1>

          {/* Título */}
          <motion.h2
            variants={itemVariants}
            className="text-2xl sm:text-4xl font-bold text-muted-foreground"
          >
            Desarrollador Full Stack
          </motion.h2>

          {/* Descripción */}
          <motion.p
            variants={itemVariants}
            className="max-w-2xl text-base sm:text-lg text-muted-foreground leading-relaxed"
          >
            Construyo aplicaciones web modernas y escalables con{' '}
            <span className="text-foreground font-medium">Angular</span>,{' '}
            <span className="text-foreground font-medium">React</span> y{' '}
            <span className="text-foreground font-medium">Node.js</span>. Integración de{' '}
            <span className="text-foreground font-medium">IA/ML</span> con Python incluida.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 justify-center">
            <Button size="lg" onClick={() => handleScroll('#proyectos')} className="px-8">
              Ver Proyectos
            </Button>
            <Button size="lg" variant="outline" onClick={() => handleScroll('#contacto')} className="px-8">
              Contáctame
            </Button>
          </motion.div>

          {/* Social links */}
          <motion.div variants={itemVariants} className="flex gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Github className="h-6 w-6" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Linkedin className="h-6 w-6" />
            </a>
          </motion.div>

          {/* Tech badges flotantes */}
          <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-2 mt-4">
            {techBadges.map((tech, i) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + i * 0.08, duration: 0.4 }}
                className="text-xs bg-muted border border-border px-3 py-1 rounded-full text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors cursor-default"
              >
                {tech}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <button
            onClick={() => handleScroll('#servicios')}
            className="text-muted-foreground hover:text-foreground transition-colors animate-bounce"
            aria-label="Scroll hacia abajo"
          >
            <ArrowDown className="h-6 w-6" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
