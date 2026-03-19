'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Star, Quote } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const testimonials = [
  {
    name: 'María González',
    role: 'CEO',
    company: 'StartupTech Chile',
    text: 'Gonzalo entregó nuestra plataforma en tiempo récord. La calidad del código es excepcional y la arquitectura permite escalar sin problemas. ¡Totalmente recomendado!',
    rating: 5,
    avatar: 'MG',
    gradient: 'from-blue-500 to-indigo-600',
  },
  {
    name: 'Carlos Rodríguez',
    role: 'CTO',
    company: 'DataVision Labs',
    text: 'Necesitábamos integrar un modelo ML en nuestra web y Gonzalo fue la única persona que pudo hacerlo de forma elegante y eficiente. Excelente comunicación durante todo el proyecto.',
    rating: 5,
    avatar: 'CR',
    gradient: 'from-violet-500 to-purple-600',
  },
  {
    name: 'Ana Martínez',
    role: 'Product Manager',
    company: 'E-Commerce Pro',
    text: 'El dashboard de analytics que desarrolló transformó la forma en que tomamos decisiones de negocio. Código limpio, bien documentado y entregado antes de lo esperado.',
    rating: 5,
    avatar: 'AM',
    gradient: 'from-emerald-500 to-teal-600',
  },
];

export function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="py-24">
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
            Testimonios
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Lo que dicen mis clientes</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            La satisfacción de mis clientes es mi mejor tarjeta de presentación.
          </p>
        </motion.div>

        {/* Grid de testimonios */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.12 }}
            >
              <Card className="h-full hover:border-primary/50 transition-all duration-300 hover:shadow-lg relative overflow-hidden">
                {/* Icono de cita decorativo */}
                <Quote className="absolute top-4 right-4 h-8 w-8 text-primary/10" />

                <CardContent className="p-6 flex flex-col h-full gap-4">
                  {/* Rating */}
                  <div className="flex gap-0.5">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  {/* Texto */}
                  <p className="text-sm text-muted-foreground leading-relaxed flex-1 italic">
                    &ldquo;{t.text}&rdquo;
                  </p>

                  {/* Autor */}
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center shrink-0`}>
                      <span className="text-xs font-bold text-white">{t.avatar}</span>
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{t.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {t.role} · {t.company}
                      </p>
                    </div>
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
