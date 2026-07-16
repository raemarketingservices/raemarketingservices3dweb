'use client';

import { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { PORTFOLIO } from '@/constants';
import { ArrowRight, Star, CheckCircle, ExternalLink } from 'lucide-react';

function PortfolioCard3D({ project, index, isActive, onClick }: { project: typeof PORTFOLIO[0]; index: number; isActive: boolean; onClick: () => void }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const progress = useRef(0);
  const [hovered, setHovered] = useState(false);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    
    const targetProgress = (hovered || isActive) ? 1 : 0;
    progress.current += (targetProgress - progress.current) * delta * 10;
    
    const p = progress.current;
    meshRef.current.scale.setScalar(1 + p * 0.05);
    meshRef.current.rotation.y = (index - 2) * 0.12 + p * 0.08;
    meshRef.current.position.z = 30 * p;
  });

  return (
    <mesh
      ref={meshRef}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      onClick={onClick}
      position={[(index - 2.5) * 4, 0, 0]}
      cursor="pointer"
    >
      <boxGeometry args={[3.5, 2.2, 0.2]} />
      <meshStandardMaterial
        color={isActive ? '#001d39' : '#001124'}
        metalness={0.2}
        roughness={0.4}
        transparent
        opacity={0.95}
        side={THREE.DoubleSide}
      />
      <Html
        transform
        style={{ width: '400px', height: '250px', pointerEvents: 'none' }}
        occlude={false}
        position={[0, 0, 0.15]}
      >
        <motion.div
          className={cn(
            'h-full relative overflow-hidden rounded-xl',
            'bg-gradient-to-br from-brand-navy/95 via-brand-navy-light/90 to-brand-navy/95',
            'border backdrop-blur-xl',
            isActive
              ? 'border-brand-gold-bright/50 shadow-[0_0_30px_rgba(59,130,246,0.2)]'
              : 'border-white/10 hover:border-brand-gold-bright/30 transition-all duration-300'
          )}
          style={{ transform: `translateZ(60px) scale(${0.95 + progress.current * 0.05})` }}
        >
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${project.image})`, filter: 'brightness(0.4)' }} />
          
          <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/90 via-transparent to-transparent" />
          
          <div className="relative z-10 h-full flex flex-col p-5">
            <div className="flex items-start justify-between mb-2">
              <span className="px-2 py-1 text-xs font-semibold rounded-full bg-brand-gold/20 text-brand-gold-bright border border-brand-gold/30">
                {project.category}
              </span>
              {project.tags.map((tag, i) => (
                <span key={i} className="px-2 py-1 text-xs text-slate-400 bg-white/5 rounded-full border border-white/10 hidden sm:inline-flex">
                  {tag}
                </span>
              ))}
            </div>
            
            <div className="flex-1 flex flex-col justify-end">
              <h3 className="font-black text-lg sm:text-xl text-white mb-2 line-clamp-1">{project.title}</h3>
              <p className="text-slate-400 text-sm line-clamp-2 mb-4">{project.description}</p>
              
              <div className="grid grid-cols-3 gap-2">
                {project.results.map((result, i) => (
                  <div key={i} className="bg-white/5 rounded-lg p-3 border border-white/10">
                    <p className="font-black text-white text-sm">{result.value}</p>
                    <p className="text-xs text-slate-500">{result.metric || result.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {isActive && (
            <div className="absolute inset-0 flex items-center justify-center bg-brand-navy/80 backdrop-blur-sm">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-gradient-to-r from-brand-gold to-brand-gold-bright text-white font-semibold rounded-xl shadow-lg shadow-brand-gold/30 flex items-center gap-2"
              >
                Ver Caso Completo
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </div>
          )}
        </motion.div>
      </Html>
    </mesh>
  );
}

function PortfolioCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  return (
    <Canvas
      camera={{ position: [0, 0, 12], fov: 30 }}
      style={{ width: '100%', height: '380px' }}
      gl={{ antialias: true, alpha: true }}
      shadows={false}
    >
      <color attach="background" args={['#00000000']} />
      <ambientLight intensity={2} color="#ffffff" />
      <directionalLight position={[5, 10, 10]} intensity={1.5} color="#ffffff" />
      <directionalLight position={[-5, -5, 5]} intensity={0.5} color="#3b82f6" />
      
      <group rotation={[-0.05, direction * 0.03, 0]}>
        {PORTFOLIO.map((project, index) => (
          <PortfolioCard3D
            key={project.id}
            project={project}
            index={index}
            isActive={index === activeIndex}
            onClick={() => {
              setDirection(index - activeIndex);
              setActiveIndex(index);
            }}
          />
        ))}
      </group>
    </Canvas>
  );
}

export function PortfolioSection() {
  const [activeProject, setActiveProject] = useState(0);
  const [showModal, setShowModal] = useState(false);

  const project = PORTFOLIO[activeProject];

  return (
    <section id="portfolio" className="relative py-24 lg:py-32 px-6 bg-slate-950 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-gold/5 via-transparent to-transparent" />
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
            <Star className="w-4 h-4" />
            Casos de Éxito
          </span>
          <h2 className="font-black text-4xl sm:text-5xl lg:text-6xl text-white mb-4">
            Resultados que{' '}
            <span className="bg-gradient-to-r from-brand-gold-bright to-brand-gold bg-clip-text text-transparent">
              hablan por sí solos
            </span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Más de 450 proyectos entregados. Cada caso es una historia de crecimiento real, medible y sostenible.
          </p>
        </motion.div>

        <div className="relative mb-12">
          <PortfolioCarousel />
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2"
          >
            {PORTFOLIO.map((_, i) => (
              <motion.button
                key={i}
                onClick={() => setActiveProject(i)}
                whileTap={{ scale: 0.9 }}
                className={cn(
                  'w-2.5 h-2.5 rounded-full transition-all',
                  i === activeProject
                    ? 'bg-brand-gold-bright w-8 shadow-lg shadow-brand-gold-bright/50'
                    : 'bg-white/20 hover:bg-white/40'
                )}
                aria-label={`Proyecto ${i + 1}`}
              />
            ))}
          </motion.div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeProject}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid lg:grid-cols-2 gap-12 items-start"
          >
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-3"
              >
                <span className="px-3 py-1.5 text-sm font-semibold rounded-full bg-brand-gold/20 text-brand-gold-bright border border-brand-gold/30">
                  {project.category}
                </span>
                <ExternalLink className="w-5 h-5 text-slate-500 hover:text-brand-gold-bright transition-colors" />
              </motion.div>

              <motion.h3
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="font-black text-3xl sm:text-4xl text-white"
              >
                {project.title}
              </motion.h3>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-slate-400 text-lg leading-relaxed"
              >
                {project.description}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="grid grid-cols-3 gap-4"
              >
                {project.results.map((result, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 + i * 0.1 }}
                    className="p-5 bg-white/5 rounded-xl border border-white/10"
                  >
                    <p className="font-black text-2xl sm:text-3xl text-brand-gold-bright">{result.value}</p>
                    <p className="text-sm text-slate-500 mt-1">{result.metric || result.label}</p>
                  </motion.div>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex flex-wrap gap-2"
              >
                {project.tags.map((tag, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + i * 0.05 }}
                    className="px-3 py-1.5 text-sm font-medium rounded-full bg-white/5 text-slate-300 border border-white/10"
                  >
                    {tag}
                  </motion.span>
                ))}
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white/5 rounded-2xl border border-white/10 p-6 backdrop-blur-xl"
            >
              <div className="flex items-start gap-4 mb-6">
                <img
                  src={project.testimonial.avatar}
                  alt={project.testimonial.author}
                  className="w-14 h-14 rounded-full ring-2 ring-brand-gold/30"
                />
                <div>
                  <p className="font-bold text-white">{project.testimonial.author}</p>
                  <p className="text-sm text-slate-400">{project.testimonial.role}, {project.testimonial.company}</p>
                </div>
              </div>
              
              <p className="text-slate-300 leading-relaxed mb-6">"{project.testimonial.text}"</p>
              
              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-sm text-slate-500">Resultado destacado: {project.testimonial.results}</span>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-4 py-2 text-sm font-semibold text-brand-gold-bright hover:text-white transition-colors flex items-center gap-1"
                >
                  Leer caso completo
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-16 text-center"
        >
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-8 py-4 rounded-xl bg-white/5 border border-white/10 text-white font-semibold hover:bg-white/10 hover:border-white/20 transition-all"
          >
            Ver Todos los Casos de Éxito
            <ArrowRight className="w-5 h-5 inline ml-2" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}