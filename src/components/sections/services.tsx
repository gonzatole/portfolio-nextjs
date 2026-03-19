'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code2, Server, Brain, Palette, Database, Cloud } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface Service {
  icon: React.ReactNode;
  title: string;
  description: string;
  techs: string[];
  color: string;
}

const services: Service[] = [
  {
    icon: <Code2 className="h-7 w-7" />,
    title: 'Desarrollo Frontend',
    description: 'Interfaces modernas, rápidas y accesibles con los mejores frameworks del mercado.',
    techs: ['Angular 21', 'React 19', 'Next.js 15', 'TypeScript', 'Tailwind CSS'],
    color: 'text-blue-500',
  },
  {
    icon: <Server className="h-7 w-7" />,
    title: 'Desarrollo Backend',
    description: 'APIs RESTful robustas y escalables, diseñadas para crecer con tu negocio.',
    techs: ['Node.js', 'Express', 'NestJS', 'TypeScript', 'JWT'],
    color: 'text-green-500',
  },
  {
    icon: <Brain className="h-7 w-7" />,
    title: 'Integración IA/ML',
    description: 'Potencia tu aplicación con inteligencia artificial y modelos de machine learning.',
    techs: ['Python', 'TensorFlow', 'Streamlit', 'Claude API', 'OpenAI'],
    color: 'text-violet-500',
  },
  {
    icon: <Palette className="h-7 w-7" />,
    title: 'Diseño UI/UX',
    description: 'Diseño centrado en el usuario, responsivo y con una experiencia de uso impecable.',
    techs: ['Tailwind CSS', 'Bootstrap 5', 'Shadcn/ui', 'Figma', 'Framer Motion'],
    color: 'text-pink-500',
  },
  {
    icon: <Database className="h-7 w-7" />,
    title: 'Bases de Datos',
    description: 'Modelado, optimización y mantenimiento de bases de datos relacionales y NoSQL.',
    techs: ['PostgreSQL', 'MongoDB', 'Prisma ORM', 'Redis', 'SQL'],
    color: 'text-amber-500',
  },
  {
    icon: <Cloud className="h-7 w-7" />,
    title: 'Deploy & DevOps',
    description: 'Despliegue en la nube con pipelines de CI/CD para entregas rápidas y seguras.',
    techs: ['Vercel', 'Railway', 'Docker', 'GitHub Actions', 'AWS'],
    color: 'text-cyan-500',
  },
];

export function Services() {
  const ref = useRef(null);
  // useInView: anima los elementos cuando entran al viewport
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="servicios" className="py-24 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header de sección */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
          ref={ref}
        >
          <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-3">
            ¿Qué ofrezco?
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Mis Servicios</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Ofrezco soluciones completas de desarrollo web, desde la interfaz hasta la base de datos,
            con integración de IA cuando el proyecto lo requiere.
          </p>
        </motion.div>

        {/* Grid de servicios */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card className="h-full hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group">
                <CardHeader>
                  <div className={`${service.color} mb-2 group-hover:scale-110 transition-transform w-fit`}>
                    {service.icon}
                  </div>
                  <CardTitle className="text-lg">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {service.techs.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs bg-muted px-2 py-0.5 rounded-full text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
