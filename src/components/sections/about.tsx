'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Download, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const skills = [
  { category: 'Frontend', items: ['Angular', 'React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'NgRx'] },
  { category: 'Backend', items: ['Node.js', 'Express', 'REST APIs', 'JWT', 'TypeScript'] },
  { category: 'Data / IA', items: ['Python', 'Pandas', 'Scikit-learn', 'Streamlit', 'TensorFlow'] },
  { category: 'Bases de Datos', items: ['PostgreSQL', 'MongoDB', 'Prisma', 'SQL'] },
  { category: 'DevOps', items: ['Git', 'Docker', 'Vercel', 'Railway', 'GitHub Actions'] },
];

const highlights = [
  'Aplicaciones escalables con arquitecturas modernas',
  'Código limpio y documentado para equipos',
  'Integración de IA/ML en productos web',
  'APIs REST robustas con Node.js',
  'Diseño responsivo mobile-first',
];

const stats = [
  { value: '4+', label: 'Proyectos completados' },
  { value: '2+', label: 'Años de experiencia' },
  { value: '10+', label: 'Tecnologías dominadas' },
];

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="sobre-mi" className="py-24 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-3">
            Conóceme
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold">Sobre Mí</h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Columna izquierda: foto + stats */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            {/* Avatar placeholder */}
            <div className="flex justify-center lg:justify-start">
              <div className="relative w-48 h-48">
                <div className="w-48 h-48 rounded-2xl bg-gradient-to-br from-primary to-blue-500 flex items-center justify-center shadow-2xl">
                  <span className="text-6xl font-black text-white">G</span>
                </div>
                {/* Decoración */}
                <div className="absolute -bottom-4 -right-4 w-48 h-48 rounded-2xl border-2 border-primary/30 -z-10" />
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center p-4 bg-background rounded-xl border border-border">
                  <p className="text-2xl font-black text-primary">{stat.value}</p>
                  <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Highlights */}
            <ul className="space-y-2">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>

            {/* Download CV */}
            <Button variant="outline" className="w-fit">
              <Download className="h-4 w-4 mr-2" />
              Descargar CV
            </Button>
          </motion.div>

          {/* Columna derecha: texto + skills */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-6"
          >
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Soy un desarrollador Full Stack con sólida experiencia en <strong className="text-foreground">Python y Machine Learning</strong>,
                que evolucionó hacia el desarrollo web moderno buscando crear productos que generen
                impacto real.
              </p>
              <p>
                Mi recorrido me llevó desde el análisis de datos hasta construir aplicaciones completas
                con <strong className="text-foreground">Angular 21</strong>, <strong className="text-foreground">React</strong> y <strong className="text-foreground">Node.js</strong>,
                aplicando arquitecturas escalables como Redux (NgRx), Clean Architecture y
                patrones de diseño modernos.
              </p>
              <p>
                Lo que me diferencia es la capacidad de integrar modelos de IA/ML directamente en
                aplicaciones web, creando productos inteligentes que antes requerían dos equipos
                distintos.
              </p>
              <p>
                Actualmente estoy disponible para proyectos freelance y colaboraciones remotas,
                con especial interés en startups y productos SaaS.
              </p>
            </div>

            {/* Skills por categoría */}
            <div className="space-y-4">
              <h3 className="font-semibold">Stack Tecnológico</h3>
              {skills.map((skillGroup) => (
                <div key={skillGroup.category}>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">
                    {skillGroup.category}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {skillGroup.items.map((skill) => (
                      <Badge key={skill} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
