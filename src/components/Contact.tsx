'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { CONTACT_INFO } from '@/constants';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

export function ContactSection() {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    budget: '',
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setFormState('success');
    setFormData({ name: '', email: '', company: '', budget: '', message: '' });
    
    setTimeout(() => setFormState('idle'), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contact" className="relative py-24 lg:py-32 px-6 bg-slate-950 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-brand-gold/10 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%231e40af%22 fill-opacity=%220.03%22%3E%3Cpath d=%22M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50" />
      
      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-gold/10 text-brand-gold-bright text-sm font-semibold mb-4">
            <Mail className="w-4 h-4" />
            Hablemos de tu proyecto
          </span>
          <h2 className="font-black text-4xl sm:text-5xl lg:text-6xl text-white mb-4">
            Listo para{' '}
            <span className="bg-gradient-to-r from-brand-gold-bright to-brand-gold bg-clip-text text-transparent">
              escalar tu negocio
            </span>
            {'?'}
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Agenda una llamada de descubrimiento gratuita. Analizaremos tu situación actual y te daremos un plan de acción concreto.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8 pr-4"
          >
            <div className="space-y-6">
              {[
                { icon: Mail, label: 'Email', value: CONTACT_INFO.email, href: `mailto:${CONTACT_INFO.email}` },
                { icon: Phone, label: 'Teléfono', value: CONTACT_INFO.phone, href: `tel:${CONTACT_INFO.phone}` },
                { icon: MapPin, label: 'Oficina', value: CONTACT_INFO.address, href: '#' },
                { icon: Clock, label: 'Horario', value: CONTACT_INFO.schedule, href: '#' },
              ].map((item, i) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  whileHover={{ x: 4 }}
                  transition={{ delay: i * 0.1 }}
                  className="group flex items-start gap-4 p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-brand-gold-bright/30 hover:bg-white/10 transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-gold/20 to-brand-gold-bright/20 flex items-center justify-center group-hover:from-brand-gold group-hover:to-brand-gold-bright group-hover:text-white transition-all">
                    <item.icon className="w-6 h-6 text-brand-gold-bright group-hover:text-white" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">{item.label}</p>
                    <p className="text-white group-hover:text-brand-gold-bright transition-colors">{item.value}</p>
                  </div>
                </motion.a>
              ))}
            </div>

            <div className="pt-8 border-t border-white/10">
              <h3 className="font-bold text-white mb-4">¿Qué pasa después de contactarnos?</h3>
              <div className="space-y-4">
                {[
                  'Llamada de descubrimiento de 30 min (gratis)',
                  'Auditoría rápida de tu presencia digital',
                  'Propuesta personalizada con roadmap y presupuesto',
                  'Kickoff y inicio de ejecución en 2 semanas',
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="flex items-center gap-3 text-slate-300"
                  >
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span>{item}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <AnimatePresence mode="wait">
              {formState === 'success' ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-white/5 rounded-3xl border border-white/10 p-12 text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                    className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6"
                  >
                    <CheckCircle className="w-10 h-10 text-green-500" />
                  </motion.div>
                  <h3 className="font-black text-2xl text-white mb-2">¡Mensaje enviado!</h3>
                  <p className="text-slate-400 mb-8">
                    Te responderemos en menos de 24 horas con los siguientes pasos.
                  </p>
                  <motion.button
                    onClick={() => setFormState('idle')}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-brand-gold to-brand-gold-bright text-white font-semibold"
                  >
                    Enviar otra consulta
                  </motion.button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="bg-white/5 rounded-3xl border border-white/10 p-8 backdrop-blur-xl"
                >
                  <div className="grid sm:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-semibold text-slate-300 mb-2">
                        Nombre completo *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        disabled={formState === 'submitting'}
                        className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 focus:border-brand-gold-bright focus:ring-2 focus:ring-brand-gold-bright/20 text-white placeholder-slate-500 transition-all disabled:opacity-50"
                        placeholder="Juan Pérez"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-slate-300 mb-2">
                        Email corporativo *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        disabled={formState === 'submitting'}
                        className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 focus:border-brand-gold-bright focus:ring-2 focus:ring-brand-gold-bright/20 text-white placeholder-slate-500 transition-all disabled:opacity-50"
                        placeholder="juan@empresa.com"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label htmlFor="company" className="block text-sm font-semibold text-slate-300 mb-2">
                        Empresa / Proyecto *
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        required
                        value={formData.company}
                        onChange={handleChange}
                        disabled={formState === 'submitting'}
                        className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 focus:border-brand-gold-bright focus:ring-2 focus:ring-brand-gold-bright/20 text-white placeholder-slate-500 transition-all disabled:opacity-50"
                        placeholder="Nombre de tu empresa"
                      />
                    </div>
                    <div>
                      <label htmlFor="budget" className="block text-sm font-semibold text-slate-300 mb-2">
                        Presupuesto mensual estimado *
                      </label>
                      <select
                        id="budget"
                        name="budget"
                        required
                        value={formData.budget}
                        onChange={handleChange}
                        disabled={formState === 'submitting'}
                        className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 focus:border-brand-gold-bright focus:ring-2 focus:ring-brand-gold-bright/20 text-white transition-all disabled:opacity-50 appearance-none bg-no-repeat bg-right"
                        style={{ backgroundImage: "url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2216%22%20height%3D%2216%22%20viewBox%3D%220%200%2016%2016%22%3E%3Cpath%20fill%3D%22%2394a3b8%22%20d%3D%22M4.646%206.646a.5.5%200%200%201%20.708%200L8%209.293l2.646-2.647a.5.5%200%200%201%20.708.708l-3%203a.5.5%200%200%201-.708%200l-3-3a.5.5%200%200%201%200-.708z%22/%3E%3C/svg%3E')", backgroundPosition: 'right 1rem center' }}
                      >
                        <option value="" disabled>Selecciona un rango</option>
                        <option value="1k-3k">$1,000 - $3,000 USD</option>
                        <option value="3k-5k">$3,000 - $5,000 USD</option>
                        <option value="5k-10k">$5,000 - $10,000 USD</option>
                        <option value="10k-20k">$10,000 - $20,000 USD</option>
                        <option value="20k+">$20,000+ USD</option>
                        <option value="custom">Proyecto personalizado</option>
                      </select>
                    </div>
                  </div>

                  <div className="mb-6">
                    <label htmlFor="message" className="block text-sm font-semibold text-slate-300 mb-2">
                      Cuéntanos sobre tu reto *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      disabled={formState === 'submitting'}
                      className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 focus:border-brand-gold-bright focus:ring-2 focus:ring-brand-gold-bright/20 text-white placeholder-slate-500 transition-all disabled:opacity-50 resize-none"
                      placeholder="¿Cuál es tu mayor desafío de marketing actual? ¿Qué objetivos tienes para los próximos 6-12 meses?"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={formState === 'submitting'}
                    className={cn(
                      'w-full py-4 rounded-xl font-semibold text-lg transition-all flex items-center justify-center gap-3',
                      formState === 'submitting'
                        ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
                        : 'bg-gradient-to-r from-brand-gold to-brand-gold-bright text-white shadow-lg shadow-brand-gold/30 hover:shadow-xl hover:shadow-brand-gold/40 hover:-translate-y-0.5'
                    )}
                  >
                    {formState === 'submitting' ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Enviando...
                      </>
                    ) : (
                      <>
                        Solicitar Auditoría Gratuita
                        <Send className="w-5 h-5" />
                      </>
                    )}
                  </button>

                  <p className="text-center text-xs text-slate-500 mt-4">
                    Al enviar, aceptas nuestra{' '}
                    <a href="#" className="text-brand-gold-bright hover:underline">Política de Privacidad</a>
                    . No hacemos spam, odiamos el spam tanto como tú.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}