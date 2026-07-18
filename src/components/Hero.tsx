import React from 'react';
import { ArrowDownCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import SafeImage from './SafeImage';

const FLYERS = [
  { id: 'CjY4pfI', title: 'Estudio Flyer I', subtitle: 'Puntillismo & Contraste' },
  { id: 'CjY4DVp', title: 'Estudio Flyer II', subtitle: 'Geometría Sagrada' },
  { id: 'CjY4ylt', title: 'Diseño Exclusivo I', subtitle: 'Realismo Oscuro' },
  { id: 'CjY4biN', title: 'Diseño Exclusivo II', subtitle: 'Whipshading Crisantemo' },
  { id: 'CjY69UX', title: 'Diseño Exclusivo III', subtitle: 'Serpiente Neo-Traditional' },
  { id: 'CjY6JJn', title: 'Diseño Exclusivo IV', subtitle: 'Biomecánica Skull' },
  { id: 'CjY6dRs', title: 'Diseño Exclusivo V', subtitle: 'Cuervo Gótico' },
  { id: 'CjY63bf', title: 'Diseño Exclusivo VI', subtitle: 'Vacío Abstracto' },
  { id: 'CjY6qs2', title: 'Diseño Exclusivo VII', subtitle: 'Diseño Chronos' }
];

export default function Hero() {
  const [currentFlyer, setCurrentFlyer] = React.useState(0);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentFlyer((prev) => (prev + 1) % FLYERS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentFlyer((prev) => (prev - 1 + FLYERS.length) % FLYERS.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentFlyer((prev) => (prev + 1) % FLYERS.length);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-28 md:pt-36 pb-16 overflow-hidden px-6 md:px-16 bg-background">
      {/* Background Radial Light Effect */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.08)_0%,transparent_70%)]" />

      {/* Decorative vertical lines for brutalist structure */}
      <div className="absolute top-0 left-16 md:left-32 w-[1px] h-full bg-white/5 z-0 pointer-events-none hidden lg:block" />
      <div className="absolute top-0 right-16 md:right-32 w-[1px] h-full bg-white/5 z-0 pointer-events-none hidden lg:block" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-12 w-full max-w-7xl mx-auto">
        
        {/* Left Typography Block */}
        <div className="lg:col-span-7 flex flex-col items-start gap-6 text-left">
          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-headline text-6xl md:text-8xl lg:text-[100px] font-black leading-[0.85] -tracking-[0.05em] uppercase flex flex-col"
          >
            <span className="block text-primary">ARTE</span>
            <span className="block outline-text tracking-tight mt-1">ETERNO</span>
          </motion.h1>

          {/* Body Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-sans text-base md:text-lg text-on-surface-variant max-w-xl leading-relaxed mt-2"
          >
            Diseños a medida, puntillismo de precisión y whipshading impecable. 
            No solo marcamos la piel; colaboramos en un ritual que define tu identidad.
          </motion.p>

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-4 w-full sm:w-auto mt-4"
          >
            <a
              href="#booking"
              className="w-full sm:w-auto text-center bg-primary text-background px-8 py-4 font-mono font-black uppercase text-sm tracking-wider rounded-full hover:bg-white hover:text-black hover:scale-[1.03] transition-all border-2 border-primary duration-300"
            >
              Reservar Turno
            </a>
            <a
              href="#portfolio"
              className="w-full sm:w-auto text-center border-2 border-white/30 text-primary hover:border-primary hover:bg-white/5 px-8 py-4 font-mono font-black uppercase text-sm tracking-wider rounded-full transition-all duration-300"
            >
              Ver Portafolio
            </a>
          </motion.div>
        </div>

        {/* Right Media showcase (Interactive Tattoo Flyers Carousel) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="lg:col-span-5 flex flex-col justify-center items-center relative w-full h-[350px] sm:h-[450px] lg:h-[520px] bg-black/40 border border-white/10 overflow-hidden rounded-2xl group hover:border-primary/30 transition-colors"
        >
          {/* Animated Background lines / grid */}
          <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none z-0" />
          
          <AnimatePresence mode="wait">
            <motion.div
              key={currentFlyer}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35 }}
              className="absolute inset-0 w-full h-full z-10"
            >
              <SafeImage
                id={FLYERS[currentFlyer].id}
                className="w-full h-full object-cover brightness-[0.7] group-hover:scale-105 duration-700 transition-transform"
                alt={FLYERS[currentFlyer].title}
              />
              
              {/* Overlay with info */}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-black/20 to-black/40 p-6 flex flex-col justify-between text-left">
                <div className="flex justify-between items-start">
                  <span className="bg-background/80 backdrop-blur-sm border border-white/10 px-3 py-1 font-mono text-[9px] text-white/50 uppercase tracking-widest rounded-full">
                    EST. 2014
                  </span>
                  <span className="bg-primary/90 text-background px-3 py-1 font-mono text-[9px] font-bold uppercase tracking-widest rounded-full">
                    FLYER {currentFlyer + 1}/{FLYERS.length}
                  </span>
                </div>

                <div className="space-y-1 bg-black/60 backdrop-blur-sm p-4 rounded-xl border border-white/5">
                  <span className="font-mono text-[10px] text-primary uppercase tracking-widest">
                    {FLYERS[currentFlyer].subtitle}
                  </span>
                  <h3 className="font-headline text-lg sm:text-xl font-bold text-white uppercase tracking-tight">
                    {FLYERS[currentFlyer].title}
                  </h3>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Interactive slider buttons */}
          <button
            onClick={handlePrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/60 border border-white/15 flex items-center justify-center text-white/70 hover:text-white hover:border-primary/50 hover:bg-black/85 transition-all cursor-pointer opacity-0 group-hover:opacity-100 duration-300"
            aria-label="Flyer anterior"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/60 border border-white/15 flex items-center justify-center text-white/70 hover:text-white hover:border-primary/50 hover:bg-black/85 transition-all cursor-pointer opacity-0 group-hover:opacity-100 duration-300"
            aria-label="Siguiente flyer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Slider dots indicator */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-1.5 bg-black/50 px-3 py-1.5 rounded-full border border-white/5">
            {FLYERS.map((_, idx) => (
              <button
                key={idx}
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentFlyer(idx);
                }}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                  currentFlyer === idx ? 'bg-primary w-4' : 'bg-white/30 hover:bg-white/60'
                }`}
                aria-label={`Ir al flyer ${idx + 1}`}
              />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Floating Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-1.5 pointer-events-none opacity-40 hover:opacity-80 transition-opacity">
        <span className="font-mono text-[10px] uppercase tracking-widest text-primary">DESPLAZAR PARA VER MÁS</span>
        <ArrowDownCircle className="w-4 h-4 text-primary animate-bounce" />
      </div>
    </section>
  );
}
