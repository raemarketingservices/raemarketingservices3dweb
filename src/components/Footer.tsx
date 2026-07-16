"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { FOOTER_LINKS, CONTACT_INFO } from "@/constants";
import { ArrowRight, Mail, MessageSquare, Send, Globe, Video, CheckCircle } from "lucide-react";

const currentYear = new Date().getFullYear();

const socialLinks = [
  { icon: Globe, href: "#", label: "LinkedIn" },
  { icon: Video, href: "#", label: "YouTube" },
  { icon: Mail, href: `mailto:${CONTACT_INFO.email}`, label: "Email" },
  { icon: MessageSquare, href: "#", label: "Chat" },
  { icon: Send, href: `tel:${CONTACT_INFO.phone}`, label: "Teléfono" },
];

export function Footer() {
  return (
    <footer className="relative bg-brand-navy-dark border-t border-brand-navy-light/30 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-gold/5 via-transparent to-transparent" />
      
      <div className="relative max-w-7xl mx-auto px-6 py-16 lg:py-24">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-gold to-brand-gold-bright flex items-center justify-center">
                <span className="text-white font-black text-xl tracking-tight">RAE</span>
              </div>
              <span className="font-black text-xl tracking-tight text-white">RAE Marketing Services</span>
            </div>
            
            <p className="text-slate-400 leading-relaxed max-w-xs">
              Agencia de marketing digital basada en datos. Transformamos marcas en líderes de mercado mediante estrategia, creatividad y ejecución impecable.
            </p>

            <div className="flex gap-4">
              {socialLinks.map((social, i) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ delay: i * 0.05 }}
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 hover:border-brand-gold-bright/50 hover:bg-white/10 flex items-center justify-center text-slate-400 hover:text-brand-gold-bright transition-all"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-wrap gap-4">
              <span className="flex items-center gap-2 text-slate-500 text-sm">
                <CheckCircle className="w-4 h-4 text-green-500" />
                Certificada Google & Meta
              </span>
              <span className="flex items-center gap-2 text-slate-500 text-sm">
                <CheckCircle className="w-4 h-4 text-green-500" />
                SOC 2 Type II
              </span>
              <span className="flex items-center gap-2 text-slate-500 text-sm">
                <CheckCircle className="w-4 h-4 text-green-500" />
                ISO 27001
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="font-bold text-white mb-4">Servicios</h4>
            <nav className="space-y-3">
              {FOOTER_LINKS.services.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  whileHover={{ x: 4 }}
                  transition={{ delay: i * 0.05 }}
                  className="block text-slate-400 hover:text-brand-gold-bright transition-colors text-sm"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="font-bold text-white mb-4">Empresa</h4>
            <nav className="space-y-3">
              {FOOTER_LINKS.company.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  whileHover={{ x: 4 }}
                  transition={{ delay: i * 0.05 }}
                  className="block text-slate-400 hover:text-brand-gold-bright transition-colors text-sm"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="font-bold text-white mb-4">Recursos</h4>
            <nav className="space-y-3">
              {FOOTER_LINKS.resources.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  whileHover={{ x: 4 }}
                  transition={{ delay: i * 0.05 }}
                  className="block text-slate-400 hover:text-brand-gold-bright transition-colors text-sm"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="pt-8 border-t border-white/10"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="flex flex-wrap items-center gap-6 text-slate-500 text-sm">
              <span>© {currentYear} RAE Marketing Services. Todos los derechos reservados.</span>
              <nav className="flex gap-6">
                {FOOTER_LINKS.legal.map((link, i) => (
                  <a key={link.label} href={link.href} className="hover:text-brand-gold-bright transition-colors">
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4"
            >
              <span className="text-slate-500 text-sm">Suscríbete a nuestro newsletter:</span>
              <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); alert('¡Gracias por suscribirte! Pronto recibirás nuestro newsletter semanal con insights de marketing.'); }}>
                <input
                  type="email"
                  placeholder="tu@email.com"
                  className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 focus:border-brand-gold-bright focus:ring-2 focus:ring-brand-gold-bright/20 text-white placeholder-slate-500 text-sm w-64"
                  required
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-brand-gold to-brand-gold-bright text-white font-semibold text-sm hover:shadow-lg hover:shadow-brand-gold/30 transition-all"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-brand-gold/50 to-transparent" />
    </footer>
  );
}