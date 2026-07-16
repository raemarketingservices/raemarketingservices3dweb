'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { SERVICES } from '@/constants';
import { Target, Search, Zap, FileText, Users, TrendingUp, ArrowRight, Check } from 'lucide-react';

const ServiceIcons = {
  Target,
  Search,
  Zap,
  FileText,
  Users,
  TrendingUp,
} as const;

function ServiceIcon({ name }: { name: keyof typeof ServiceIcons }) {
  const Icon = ServiceIcons[name];
  return <Icon className="w-7 h-7" />;
}

export function ServicesSection() {
  return (
    <section id="services" className="relative py-24 lg:py-32 px-6 bg-slate-50 dark:bg-slate-950 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-gold/5 via-transparent to-transparent" />
      
      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 lg:mb-20"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-gold/10 text-brand-gold text-sm font-semibold mb-4">
            <span className="w-2 h-2 rounded-full bg-brand-gold-bright animate-pulse" />
            Servicios Principales
          </span>
          <h2 className="font-black text-4xl sm:text-5xl lg:text-6xl text-slate-900 dark:text-white mb-4">
            Soluciones integrales para{' '}
            <span className="bg-gradient-to-r from-brand-gold to-brand-gold-bright bg-clip-text text-transparent">
              escalar tu negocio
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Cada servicio está diseñado para trabajar en sinergia. Combina estrategia, ejecución y optimización continua para resultados compuestos.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {SERVICES.map((service, index) => {
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={cn(
                  'group relative p-8 rounded-3xl border overflow-hidden transition-all duration-500',
                  'bg-white dark:bg-slate-900',
                  'border-white/20 dark:border-slate-700/50',
                  'hover:border-brand-gold-bright/50',
                  'hover:shadow-2xl hover:shadow-brand-gold/10',
                  'hover:-translate-y-1'
                )}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-brand-gold/5 via-transparent to-brand-gold-bright/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10">
                  <div className={cn(
                    'w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-all duration-500',
                    'group-hover:scale-110 group-hover:rotate-3',
                    service.color
                  )}>
                    <ServiceIcon name={service.icon as keyof typeof ServiceIcons} />
                  </div>

                  <h3 className="font-black text-2xl text-slate-900 dark:text-white mb-3">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                    {service.shortDesc}
                  </p>

                  <div className="space-y-3 mb-6 border-t border-white/20 dark:border-slate-700/50 pt-4">
                    {service.stats.map((stat, i) => (
                      <div key={i} className="flex items-center justify-between">
                        <span className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                          {stat.label}
                        </span>
                        <span className="font-bold text-slate-900 dark:text-white text-sm">
                          {stat.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  <motion.button
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300
                      bg-brand-navy text-white hover:bg-brand-gold hover:text-white
                      group-hover:bg-brand-gold group-hover:text-white"
                  >
                    <span>Explorar servicio</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </motion.button>
                </div>

                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="absolute inset-0 bg-gradient-to-br from-brand-navy/95 via-brand-navy-light/90 to-brand-navy/95 p-8 overflow-y-auto z-20"
                  style={{ display: 'none' }}
                >
                  <button className="absolute top-4 right-4 w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                  </button>
                  
                  <div className="mt-12 space-y-6">
                    <p className="text-slate-300 leading-relaxed">{service.fullDesc}</p>
                    
                    <div>
                      <h4 className="font-bold text-white mb-4 flex items-center gap-2">
                        <Check className="w-5 h-5 text-brand-gold-bright" />
                        Qué incluye
                      </h4>
                      <ul className="space-y-3">
                        {service.features.map((feature, i) => (
                          <li key={i} className="flex items-center gap-3 text-slate-300">
                            <Check className="w-5 h-5 text-brand-gold-bright flex-shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-16 text-center"
        >
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-8 py-4 rounded-xl bg-white/5 border border-white/10 text-white font-semibold hover:bg-white/10 hover:border-white/20 transition-all"
          >
            Ver Todos los Servicios
            <ArrowRight className="w-5 h-5 inline ml-2" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}