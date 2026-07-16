'use client';

import { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html, Text } from '@react-three/drei';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { ArrowRight, Sparkles, Target, TrendingUp, Users, Lightbulb, Rocket } from 'lucide-react';

const SERVICES = [
  { icon: Target, label: 'Estrategia Digital', color: '#1e40af' },
  { icon: TrendingUp, label: 'SEO & Posicionamiento', color: '#3b82f6' },
  { icon: Rocket, label: 'Publicidad Pagada (PPC)', color: '#1d4ed8' },
  { icon: Lightbulb, label: 'Content Marketing', color: '#60a5fa' },
  { icon: Users, label: 'Social Media Management', color: '#93c5fd' },
  { icon: Sparkles, label: 'CRO & UX Optimization', color: '#dbeafe' },
];

function HeroCanvas() {
  const { viewport } = useThree();
  const timeRef = useRef(0);
  const mouseRef = useRef({ x: 0, y: 0 });
  const particlesRef = useRef<THREE.Points<THREE.BufferGeometry, THREE.PointsMaterial> | null>(null);
  const geometryRef = useRef<THREE.BufferGeometry | null>(null);
  const materialRef = useRef<THREE.PointsMaterial | null>(null);
  const floatOffsetRef = useRef(Math.random() * Math.PI * 2);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      mouseRef.current.x = (event.clientX / viewport.width) * 2 - 1;
      mouseRef.current.y = -(event.clientY / viewport.height) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [viewport]);

  useFrame((state, delta) => {
    timeRef.current += delta * 0.15;

    if (particlesRef.current && geometryRef.current && materialRef.current) {
      const positions = geometryRef.current.attributes.position.array as Float32Array;
      const sizes = geometryRef.current.attributes.size.array as Float32Array;
      const alphas = geometryRef.current.attributes.alpha.array as Float32Array;
      const colors = geometryRef.current.attributes.color.array as Float32Array;

      const color1 = new THREE.Color('#001d39');
      const color2 = new THREE.Color('#1e40af');
      const color3 = new THREE.Color('#3b82f6');
      const color4 = new THREE.Color('#60a5fa');

      for (let i = 0; i < positions.length; i += 3) {
        const x = positions[i];
        const y = positions[i + 1];
        const z = positions[i + 2];

        const angle = timeRef.current + floatOffsetRef.current + i * 0.01;
        const radius = 15 + Math.sin(angle * 0.5) * 5;

        positions[i] = Math.cos(angle) * radius + Math.sin(timeRef.current * 0.3 + i * 0.1) * 2;
        positions[i + 1] = Math.sin(angle * 0.7) * radius * 0.8 + Math.cos(timeRef.current * 0.4 + i * 0.15) * 1.5;
        positions[i + 2] = Math.cos(angle * 1.3) * radius * 0.6 + Math.sin(timeRef.current * 0.2 + i * 0.05) * 3;

        const mouseInfluence = 0.02;
        positions[i] += mouseRef.current.x * mouseInfluence * (z + 20);
        positions[i + 1] += mouseRef.current.y * mouseInfluence * (z + 20);

        const wave = Math.sin(timeRef.current * 2 + i * 0.05) * 0.5 + 0.5;
        sizes[i / 3] = 0.15 + wave * 0.3;
        alphas[i / 3] = 0.3 + wave * 0.5;

        const colorMix = (Math.sin(timeRef.current + i * 0.02) + 1) / 2;
        const c = new THREE.Color().lerpColors(color1, color4, colorMix);
        colors[i] = c.r;
        colors[i + 1] = c.g;
        colors[i + 2] = c.b;
      }

      geometryRef.current.attributes.position.needsUpdate = true;
      geometryRef.current.attributes.size.needsUpdate = true;
      geometryRef.current.attributes.alpha.needsUpdate = true;
      geometryRef.current.attributes.color.needsUpdate = true;

      particlesRef.current.rotation.y += delta * 0.02;
      particlesRef.current.rotation.x += delta * 0.01;
    }
  });

  return (
    <points
      ref={particlesRef}
      onPointerOver={(e) => (e.stopPropagation(), (materialRef.current!.opacity = 0.8))}
      onPointerOut={(e) => (e.stopPropagation(), (materialRef.current!.opacity = 0.5))}
    >
      <bufferGeometry ref={geometryRef} attach="geometry">
        <bufferAttribute
          name="position"
          count={3000}
          itemSize={3}
          array={new Float32Array(
            Array.from({ length: 9000 }, () => (Math.random() - 0.5) * 50)
          )}
          attach="attributes-position"
        />
        <bufferAttribute
          name="size"
          count={3000}
          itemSize={1}
          array={new Float32Array(Array.from({ length: 3000 }, () => Math.random() * 0.5 + 0.1))}
          attach="attributes-size"
        />
        <bufferAttribute
          name="alpha"
          count={3000}
          itemSize={1}
          array={new Float32Array(Array.from({ length: 3000 }, () => Math.random() * 0.5 + 0.3))}
          attach="attributes-alpha"
        />
        <bufferAttribute
          name="color"
          count={3000}
          itemSize={3}
          array={new Float32Array(
            Array.from({ length: 9000 }, () => Math.random())
          )}
          attach="attributes-color"
        />
      </bufferGeometry>
      <pointsMaterial
        ref={materialRef}
        attach="material"
        vertexColors
        sizeAttenuation
        transparent
        opacity={0.5}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function FloatingOrbs() {
  const { viewport } = useThree();
  const timeRef = useRef(0);

  useFrame((_, delta) => {
    timeRef.current += delta;
  });

  const orbs = [
    { x: -viewport.width * 0.01, y: viewport.height * 0.008, z: -30, size: 8, speed: 0.3, color: '#1e40af', opacity: 0.15 },
    { x: viewport.width * 0.012, y: -viewport.height * 0.006, z: -25, size: 12, speed: 0.2, color: '#3b82f6', opacity: 0.1 },
    { x: -viewport.width * 0.008, y: -viewport.height * 0.01, z: -35, size: 6, speed: 0.4, color: '#60a5fa', opacity: 0.12 },
    { x: viewport.width * 0.015, y: viewport.height * 0.01, z: -20, size: 10, speed: 0.25, color: '#1d4ed8', opacity: 0.08 },
  ];

  return (
    <>
      {orbs.map((orb, i) => (
        <mesh
          key={i}
          position={[
            Math.sin(timeRef.current * orb.speed + i) * orb.x,
            Math.cos(timeRef.current * orb.speed * 0.7 + i) * orb.y,
            orb.z,
          ]}
          onPointerOver={(e) => e.stopPropagation()}
        >
          <sphereGeometry args={[orb.size, 32, 32]} />
          <meshBasicMaterial
            color={orb.color}
            transparent
            opacity={orb.opacity}
            depthWrite={false}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </>
  );
}

function GridFloor() {
  const { viewport } = useThree();
  const timeRef = useRef(0);

  useFrame((_, delta) => {
    timeRef.current += delta * 0.1;
  });

  return (
    <group>
      <gridHelper args={[80, 40, '#001124', '#001d39']} position={[0, -15, -20]} />
      <mesh position={[0, -15.1, -20]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[80, 80, 40, 40]} />
        <meshBasicMaterial
          color="#000a1a"
          transparent
          opacity={0.3}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

export function Hero3DBackground() {
  return (
    <Canvas
      camera={{ position: [0, 0, 50], fov: 45 }}
      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}
      gl={{ antialias: true, alpha: true, preserveDrawingBuffer: false }}
      shadows={false}
    >
      <color attach="background" args={['#000a1a']} />
      <fog attach="fog" args={['#000a1a', 30, 100]} />
      <ambientLight intensity={0.6} color="#ffffff" />
      <directionalLight position={[10, 10, 20]} intensity={0.5} color="#3b82f6" />
      <directionalLight position={[-10, -5, 10]} intensity={0.3} color="#1e40af" />
      <pointLight position={[0, 10, 10]} intensity={0.4} color="#60a5fa" decay={2} distance={50} />
      <HeroCanvas />
      <FloatingOrbs />
      <GridFloor />
    </Canvas>
  );
}

export function HeroContent() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={cn('relative z-10 min-h-screen flex flex-col', 'bg-gradient-to-b from-brand-navy-dark via-brand-navy to-brand-navy-light/50')}>
      <Hero3DBackground />
      
      <nav className={cn('fixed top-0 left-0 right-0 z-50 px-6 py-4 transition-all duration-300', scrolled ? 'bg-brand-navy-dark/95 backdrop-blur-xl border-b border-brand-navy-light/30' : 'bg-transparent')}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-gold to-brand-gold-bright flex items-center justify-center">
              <span className="text-white font-black text-lg tracking-tight">RAE</span>
            </div>
            <span className="font-black text-xl tracking-tight text-white hidden sm:block">RAE Marketing Services</span>
          </motion.div>

          <div className="hidden md:flex items-center gap-8">
            {['Servicios', 'Portafolio', 'Proceso', 'Equipo', 'Casos de Éxito'].map((item, i) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 * (i + 1), ease: 'easeOut' }}
                className="text-slate-300 hover:text-brand-gold-bright transition-colors font-medium text-sm relative group"
              >
                {item}
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-gold-bright scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              </motion.a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.5 }}
              className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
            >
              Iniciar Sesión
            </motion.button>
            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.55 }}
              className="px-6 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-brand-gold to-brand-gold-bright rounded-xl hover:from-brand-gold-bright hover:to-brand-gold-accent transition-all shadow-lg shadow-brand-gold/25 hover:shadow-xl hover:shadow-brand-gold/40"
            >
              <span className="flex items-center gap-2">Comenzar Ahora <ArrowRight className="w-4 h-4" /></span>
            </motion.button>
          </div>
        </div>
      </nav>

      <main className="flex-1 flex items-center justify-center px-6 py-32 relative">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-gold/10 border border-brand-gold/30 text-brand-gold-bright text-sm font-medium mb-6"
              >
                <Sparkles className="w-4 h-4" />
                <span>Agencia de Marketing Digital #1 en LATAM</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' }}
                className="font-black text-5xl sm:text-6xl lg:text-7xl leading-[1.05] tracking-tight text-white mb-6"
              >
                Transformamos marcas en{' '}
                <span className="relative">
                  <span className="relative z-10 bg-gradient-to-r from-white via-brand-gold-bright to-white bg-clip-text text-transparent">
                    líderes de mercado
                  </span>
                  <span className="absolute -bottom-2 left-0 right-0 h-2 bg-gradient-to-r from-brand-gold/30 to-brand-gold-bright/30 rounded-full" />
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4, ease: 'easeOut' }}
                className="text-lg sm:text-xl text-slate-300 leading-relaxed mb-8 max-w-xl"
              >
                Estrategia basada en datos, creatividad que convierte y ejecución impecable.
                Hemos generado <span className="font-bold text-brand-gold-bright">$50M+</span> en revenue para 120+ clientes.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.5, ease: 'easeOut' }}
                className="flex flex-wrap items-center gap-4 mb-12"
              >
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="group px-8 py-4 rounded-xl bg-gradient-to-r from-brand-gold to-brand-gold-bright text-white font-semibold text-lg shadow-xl shadow-brand-gold/30 hover:shadow-2xl hover:shadow-brand-gold/50 transition-all"
                >
                  <span className="flex items-center gap-3">
                    Solicitar Auditoría Gratuita
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-8 py-4 rounded-xl bg-white/5 border border-white/10 text-white font-semibold text-lg hover:bg-white/10 hover:border-white/20 transition-all backdrop-blur-sm"
                >
                  Ver Casos de Éxito
                </motion.button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.6, ease: 'easeOut' }}
                className="flex flex-wrap items-center gap-8 text-slate-400"
              >
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-sm">Monitoreo 24/7</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-brand-gold-bright animate-pulse" style={{ animationDelay: '0.2s' }} />
                  <span className="text-sm">Reportes Semanales</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" style={{ animationDelay: '0.4s' }} />
                  <span className="text-sm">Soporte Dedicado</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" style={{ animationDelay: '0.6s' }} />
                  <span className="text-sm">Sin Contratos de Permanencia</span>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
              className="relative"
            >
              <div className="relative aspect-square max-w-md mx-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-brand-gold/20 via-transparent to-brand-gold-bright/20 rounded-3xl blur-3xl animate-pulse" style={{ animationDuration: '4s' }} />
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-gold-bright/10 via-transparent to-brand-gold/10 rounded-3xl blur-3xl animate-pulse" style={{ animationDuration: '3s', animationDelay: '1s' }} />
                
                <div className="relative z-10 aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-brand-navy-light/50 to-brand-navy/50 border border-brand-navy-light/30 shadow-2xl shadow-brand-navy-dark/50">
                  <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%231e40af%22 fill-opacity=%220.05%22%3E%3Cpath d=%22M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-20" />
                  
                  <div className="absolute top-6 left-6 right-6 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500" />
                      <div className="w-3 h-3 rounded-full bg-green-500" />
                    </div>
                    <div className="px-3 py-1 bg-white/5 rounded-lg text-xs text-slate-400 font-mono">dashboard.raemarketing.com</div>
                  </div>

                  <div className="p-6 pt-16 space-y-4">
                    <div className="grid grid-cols-3 gap-4">
                      {[
                        { label: 'Revenue/Mes', value: '$127K', change: '+23%', trend: 'up' },
                        { label: 'Leads Cualificados', value: '1,247', change: '+18%', trend: 'up' },
                        { label: 'CAC', value: '$342', change: '-12%', trend: 'down' },
                      ].map((stat, i) => (
                        <motion.div
                          key={stat.label}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.5, delay: 0.7 + i * 0.1 }}
                          className="bg-white/5 rounded-xl p-4 border border-white/10"
                        >
                          <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">{stat.label}</p>
                          <p className="text-2xl font-black text-white">{stat.value}</p>
                          <p className={cn('text-xs font-semibold mt-1', stat.trend === 'up' ? 'text-green-400' : 'text-red-400')}>
                            {stat.change} vs mes anterior
                          </p>
                        </motion.div>
                      ))}
                    </div>

                    <div className="h-32 bg-white/5 rounded-xl border border-white/10 relative overflow-hidden">
                      <svg viewBox="0 0 300 100" className="w-full h-full" preserveAspectRatio="none">
                        <defs>
                          <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.4" />
                            <stop offset="100%" stopColor="#1e40af" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                        <path
                          d="M10,80 C50,20 100,60 150,30 C200,10 250,40 290,20"
                          stroke="url(#chartGradient)"
                          strokeWidth="3"
                          fill="none"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="stroke-brand-gold-bright"
                        />
                        <path
                          d="M10,80 C50,20 100,60 150,30 C200,10 250,40 290,20"
                          stroke="#3b82f6"
                          strokeWidth="2"
                          fill="none"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeDasharray="400"
                          strokeDashoffset="400"
                        >
                          <animate
                            attributeName="strokeDashoffset"
                            from="400"
                            to="0"
                            dur="2s"
                            repeatCount="indefinite"
                            begin="1s"
                          />
                        </path>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.2 }}
                className="absolute -bottom-8 -left-8 md:-left-12 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl"
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
                    <TrendingUp className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-black text-white">+247%</p>
                    <p className="text-sm text-slate-400">ROI promedio clientes</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.3 }}
                className="absolute -bottom-8 right-8 md:right-12 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl"
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center">
                    <Users className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-black text-white">120+</p>
                    <p className="text-sm text-slate-400">Clientes activos</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce"
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-white/50 animate-bounce" style={{ animationDuration: '1.5s' }} />
          </div>
        </motion.div>
      </main>
    </header>
  );
}