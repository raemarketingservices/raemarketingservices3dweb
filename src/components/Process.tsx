'use client';

import { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { PROCESS_STEPS } from '@/constants';
import { Search, Target, Settings, Rocket, TrendingUp, Globe, CheckCircle, ChevronRight } from 'lucide-react';

const StepIcons = {
  Search,
  Target,
  Settings,
  Rocket,
  TrendingUp,
  Globe,
} as const;

function StepIcon({ name }: { name: keyof typeof StepIcons }) {
  const Icon = StepIcons[name];
  return <Icon className="w-6 h-6" />;
}

function StepNode({ step, index, isActive, progress }: { step: typeof PROCESS_STEPS[0]; index: number; isActive: boolean; progress: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const { viewport } = useThree();
  const [hovered, setHovered] = useState(false);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    const targetProgress = (hovered || isActive) ? 1 : 0;
    progress.current = progress.current ? progress.current + (targetProgress - progress.current) * delta * 10 : targetProgress;
    
    const p = progress.current || 0;
    meshRef.current.scale.setScalar(1 + p * 0.15);
    meshRef.current.position.z = 50 * p;
  });

  if (!progress.current) progress.current = 0;

  const StepIcon = StepIcons[step.icon as keyof typeof StepIcons];

  return (
    <mesh
      ref={meshRef}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      position={[(index - 2.5) * 3.5, Math.sin(index) * 0.5, 0]}
      cursor="pointer"
    >
      <sphereGeometry args={[1.2, 32, 32]} />
      <meshStandardMaterial
        color={isActive ? '#1e40af' : '#001d39'}
        metalness={0.2}
        roughness={0.3}
        transparent
        opacity={0.9}
        emissive={isActive ? '#3b82f6' : '#000000'}
        emissiveIntensity={isActive ? 0.3 : 0}
      />
      <Html
        transform
        style={{ width: '280px', height: '320px', pointerEvents: 'none' }}
        occlude={false}
        position={[0, -2.5, 2]}
      >
        <motion.div
          className={cn(
            'h-full p-5 flex flex-col',
            'bg-gradient-to-br from-brand-navy/95 via-brand-navy-light/90 to-brand-navy/95',
            'rounded-2xl border backdrop-blur-xl',
            isActive
              ? 'border-brand-gold-bright/50 shadow-[0_0_40px_rgba(59,130,246,0.3)]'
              : 'border-white/10 hover:border-brand-gold-bright/30 transition-all duration-300'
          )}
          style={{ transform: `translateZ(60px) scale(${0.9 + (progress.current || 0) * 0.1})` }}
        >
<div className={cn(
            'w-14 h-14 rounded-2xl flex items-center justify-center mb-4 transition-all duration-300',
            isActive
              ? 'bg-gradient-to-br from-brand-gold to-brand-gold-bright text-white shadow-lg shadow-brand-gold/30'
              : 'bg-white/5 text-brand-gold-bright hover:bg-gradient-to-br hover:from-brand-gold hover:to-brand-gold-bright hover:text-white'
          )}>
            <StepIcon name={step.icon as keyof typeof StepIcons} />
          </div>

          <div className="flex items-center gap-2 mb-3">
            <span className="font-black text-2xl text-brand-gold-bright">{step.step}</span>
            <span className="flex-1 h-px bg-gradient-to-r from-brand-gold-bright to-transparent" />
          </div>

          <h3 className="font-black text-lg text-white mb-2">{step.title}</h3>
          <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-1">{step.description}</p>

          <div className="space-y-2 mb-4 pt-4 border-t border-white/10">
            <p className="font-semibold text-xs text-slate-500 uppercase tracking-wider">Entregables:</p>
            <div className="flex flex-wrap gap-1.5">
              {step.deliverables.slice(0, 3).map((d, i) => (
                <span key={i} className="px-2 py-0.5 text-xs bg-white/5 text-slate-300 rounded-full border border-white/10">
                  {d}
                </span>
              ))}
              {step.deliverables.length > 3 && (
                <span className="px-2 py-0.5 text-xs bg-brand-gold/20 text-brand-gold-bright rounded-full border border-brand-gold/30">
                  +{step.deliverables.length - 3} más
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm">
            <span className="text-slate-500">{step.duration}</span>
            <ChevronRight className="w-4 h-4 text-brand-gold-bright" />
          </div>
        </motion.div>
      </Html>
    </mesh>
  );
}

StepNode.displayName = 'StepNode';

function ProcessPath() {
  const timeRef = useRef(0);
  const pointsRef = useRef<THREE.Vector3[]>([]);

  useFrame((_, delta) => {
    timeRef.current += delta * 0.5;
  });

  return (
    <Html
      transform
      style={{ width: '100%', height: '100%', pointerEvents: 'none' }}
      occlude={false}
      position={[0, -3.5, -1]}
    >
      <svg viewBox="0 0 800 100" className="w-full h-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1e40af" stopOpacity="0.5" />
            <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.5" />
          </linearGradient>
        </defs>
        <path
          d="M50,50 C183,50 316,50 450,50 C583,50 716,50 750,50"
          stroke="url(#pathGradient)"
          strokeWidth="3"
          fill="none"
          strokeDasharray="1000"
          strokeDashoffset="1000"
          strokeLinecap="round"
        >
          <animate
            attributeName="strokeDashoffset"
            from="1000"
            to="0"
            dur="3s"
            repeatCount="indefinite"
          />
        </path>
        {PROCESS_STEPS.map((_, i) => (
          <circle
            key={i}
            cx={50 + i * 140}
            cy={50}
            r={isNaN(i) ? 0 : 8}
            fill="#001d39"
            stroke="#3b82f6"
            strokeWidth="2"
          />
        ))}
      </svg>
    </Html>
  );
}

function ProcessCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  return (
    <Canvas
      camera={{ position: [0, 0, 15], fov: 35 }}
      style={{ width: '100%', height: '450px' }}
      gl={{ antialias: true, alpha: true }}
      shadows={false}
    >
      <color attach="background" args={['#00000000']} />
      <ambientLight intensity={2} color="#ffffff" />
      <directionalLight position={[5, 10, 10]} intensity={1.5} color="#ffffff" />
      <directionalLight position={[-5, -5, 5]} intensity={0.5} color="#3b82f6" />
      
      <group rotation={[-0.1, direction * 0.05, 0]}>
        <ProcessPath />
        {PROCESS_STEPS.map((step, index) => (
          <StepNode
            key={step.step}
            step={step}
            index={index}
            isActive={index === activeIndex}
            onClick={() => {
              setDirection(index - activeIndex);
              setActiveIndex(index);
            }}
            progress={{ current: 0 }}
          />
        ))}
      </group>
    </Canvas>
  );
}

export function ProcessSection() {
  const [activeStep, setActiveStep] = useState(0);
  const [expanded, setExpanded] = useState(false);

  const step = PROCESS_STEPS[activeStep];
  const StepIcon = StepIcons[step.icon as keyof typeof StepIcons];

  return (
    <section id="process" className="relative py-24 lg:py-32 px-6 bg-slate-50 dark:bg-slate-950 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-gold/5 via-transparent to-transparent" />
      
      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-gold/10 text-brand-gold text-sm font-semibold mb-4">
            <Target className="w-4 h-4" />
            Nuestra Metodología
          </span>
          <h2 className="font-black text-4xl sm:text-5xl lg:text-6xl text-slate-900 dark:text-white mb-4">
            Proceso probado para{' '}
            <span className="bg-gradient-to-r from-brand-gold to-brand-gold-bright bg-clip-text text-transparent">
              resultados predecibles
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Seis fases diseñadas para minimizar riesgo, maximizar aprendizaje y escalar lo que funciona.
            Sin suposiciones, solo datos y ejecución.
          </p>
        </motion.div>

        <div className="relative mb-12">
          <ProcessCarousel />
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2"
          >
            {PROCESS_STEPS.map((_, i) => (
              <motion.button
                key={i}
                onClick={() => setActiveStep(i)}
                whileTap={{ scale: 0.9 }}
                className={cn(
                  'w-2.5 h-2.5 rounded-full transition-all',
                  i === activeStep
                    ? 'bg-brand-gold-bright w-8 shadow-lg shadow-brand-gold-bright/50'
                    : 'bg-white/30 hover:bg-white/50 dark:bg-slate-600/50 dark:hover:bg-slate-600'
                )}
                aria-label={`Fase ${i + 1}`}
              />
            ))}
          </motion.div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start"
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6 pr-4"
            >
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-gold to-brand-gold-bright flex items-center justify-center">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <div>
                  <span className="font-black text-3xl text-brand-gold-bright">{step.step}</span>
                  <h3 className="font-black text-3xl text-slate-900 dark:text-white mt-1">{step.title}</h3>
                </div>
              </div>

              <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg">
                {step.description}
              </p>

              <div className="space-y-3">
                <p className="font-semibold text-slate-900 dark:text-white">Duración: <span className="font-normal text-brand-gold">{step.duration}</span></p>
                <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
                  <p className="font-semibold text-slate-900 dark:text-white mb-3">Entregables clave:</p>
                  <div className="flex flex-wrap gap-2">
                    {step.deliverables.map((d, i) => (
                      <motion.span
                        key={i}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 + i * 0.05 }}
                        className="px-3 py-1.5 text-sm bg-white/50 dark:bg-slate-900/50 text-slate-700 dark:text-slate-300 rounded-xl border border-slate-200 dark:border-slate-700"
                      >
                        {d}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              {PROCESS_STEPS.map((s, i) => (
                <motion.button
                  key={s.step}
                  onClick={() => setActiveStep(i)}
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  className={cn(
                    'group p-5 rounded-2xl text-left transition-all',
                    i === activeStep
                      ? 'bg-gradient-to-r from-brand-gold/10 to-brand-gold-bright/10 border border-brand-gold-bright/30'
                      : 'bg-white/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 hover:border-brand-gold-bright/30'
                  )}
                >
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      'w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-all',
                      i === activeStep
                        ? 'bg-gradient-to-br from-brand-gold to-brand-gold-bright text-white'
                        : 'bg-white/50 dark:bg-slate-800/50 text-brand-gold-bright group-hover:bg-gradient-to-br group-hover:from-brand-gold group-hover:to-brand-gold-bright group-hover:text-white'
                    )}>
                      <StepIcon name={s.icon as keyof typeof StepIcons} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={cn(
                          'font-black text-lg',
                          i === activeStep ? 'text-brand-gold' : 'text-slate-900 dark:text-white'
                        )}>
                          {s.step}
                        </span>
                        <h4 className={cn(
                          'font-bold',
                          i === activeStep ? 'text-brand-gold' : 'text-slate-900 dark:text-white'
                        )}>
                          {s.title}
                        </h4>
                      </div>
                      <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-1">
                        {s.description}
                      </p>
                    </div>
                    {i === activeStep && (
                      <CheckCircle className="w-6 h-6 text-brand-gold-bright" />
                    )}
                  </div>
                </motion.button>
              ))}
            </motion.div>
          </motion.div>
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1 }}
          className="mt-16 text-center"
        >
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-8 py-4 rounded-xl bg-gradient-to-r from-brand-gold to-brand-gold-bright text-white font-semibold shadow-lg shadow-brand-gold/30 hover:shadow-xl hover:shadow-brand-gold/40 transition-all"
          >
            Ver Metodología Completa
            <ChevronRight className="w-5 h-5 inline-block ml-2" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}