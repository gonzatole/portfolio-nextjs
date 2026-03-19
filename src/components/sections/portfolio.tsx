'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface Project {
  title: string;
  description: string;
  techs: string[];
  category: string;
  gradient: string;
  demoUrl: string;
  repoUrl: string;
  status: 'live' | 'development' | 'completed';
}

const projects: Project[] = [
  {
    title: 'TechStore',
    description:
      'E-commerce completo con catálogo de productos, carrito de compras y gestión de estado global. Arquitectura feature-based con lazy loading y patrón smart/dumb components.',
    techs: ['Angular 21', 'NgRx', 'Node.js', 'Express', 'Bootstrap 5', 'TypeScript'],
    category: 'Full Stack',
    gradient: 'from-blue-600 to-indigo-700',
    demoUrl: '#',
    repoUrl: '#',
    status: 'completed',
  },
  {
    title: 'ML Explorer',
    description:
      'Dashboard interactivo para exploración y visualización de modelos de machine learning. Análisis de datos, métricas de rendimiento y comparación de modelos en tiempo real.',
    techs: ['Python', 'Streamlit', 'Scikit-learn', 'Pandas', 'Matplotlib'],
    category: 'Data Science',
    gradient: 'from-violet-600 to-purple-700',
    demoUrl: '#',
    repoUrl: '#',
    status: 'completed',
  },
  {
    title: 'SaaS Dashboard',
    description:
      'Template de administración SaaS con analytics, gestión de productos y clientes, facturación y configuración. Diseñado para ser vendido como producto.',
    techs: ['Next.js 15', 'React', 'Shadcn/ui', 'Recharts', 'TanStack Table', 'TypeScript'],
    category: 'Frontend',
    gradient: 'from-emerald-600 to-teal-700',
    demoUrl: '#',
    repoUrl: '#',
    status: 'development',
  },
  {
    title: 'REST API Platform',
    description:
      'Backend escalable con autenticación JWT, manejo de roles, documentación Swagger y conexión a PostgreSQL. Diseñado con principios SOLID y patrón Repository.',
    techs: ['Node.js', 'Express', 'TypeScript', 'PostgreSQL', 'JWT', 'Prisma'],
    category: 'Backend',
    gradient: 'from-amber-600 to-orange-700',
    demoUrl: '#',
    repoUrl: '#',
    status: 'development',
  },
];

const statusLabels: Record<Project['status'], { label: string; className: string }> = {
  live: { label: '🟢 Live', className: 'bg-green-500/10 text-green-600 border-green-500/30' },
  completed: { label: '✅ Completado', className: 'bg-blue-500/10 text-blue-600 border-blue-500/30' },
  development: { label: '🔧 En desarrollo', className: 'bg-amber-500/10 text-amber-600 border-amber-500/30' },
};

export function Portfolio() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="proyectos" className="py-24">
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
            Mi trabajo
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Proyectos Destacados</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Una selección de proyectos que demuestran mis habilidades en desarrollo full stack,
            desde aplicaciones web hasta integración de IA.
          </p>
        </motion.div>

        {/* Grid de proyectos */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.12 }}
            >
              <Card className="overflow-hidden h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
                {/* Imagen / Banner con gradiente */}
                <div className={`h-44 bg-gradient-to-br ${project.gradient} relative flex items-center justify-center`}>
                  <span className="text-white/20 text-8xl font-black select-none">
                    {project.title[0]}
                  </span>
                  {/* Badge de categoría */}
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-black/30 text-white border-0 backdrop-blur-sm">
                      {project.category}
                    </Badge>
                  </div>
                  {/* Badge de estado */}
                  <div className="absolute top-4 right-4">
                    <Badge
                      variant="outline"
                      className={`${statusLabels[project.status].className} backdrop-blur-sm`}
                    >
                      {statusLabels[project.status].label}
                    </Badge>
                  </div>
                </div>

                <CardContent className="p-6 space-y-4">
                  <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech badges */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.techs.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs bg-muted px-2 py-0.5 rounded-full text-muted-foreground border border-border"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Botones */}
                  <div className="flex gap-3 pt-2">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 text-xs font-medium h-8 px-3 rounded-md bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Ver Demo
                    </a>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 text-xs font-medium h-8 px-3 rounded-md border border-input bg-background hover:bg-accent hover:text-accent-foreground transition-colors"
                    >
                      <Github className="h-3.5 w-3.5" />
                      GitHub
                    </a>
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
