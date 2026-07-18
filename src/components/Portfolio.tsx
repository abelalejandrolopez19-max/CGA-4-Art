import React from 'react';
import { PortfolioItem, StyleCategory } from '../types';
import { X, Calendar, Focus, ArrowUpRight, HelpCircle, Plus, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import SafeImage from './SafeImage';

interface PortfolioProps {
  onSelectStyle: (styleName: string) => void;
}

const PORTFOLIO_DATA: PortfolioItem[] = [
  {
    id: 'omen',
    title: 'THE OMEN (EL AGÜERO)',
    category: 'BLACKWORK',
    session: 'SESIÓN 04',
    image: 'CjY6dRs',
    alt: 'Tatuaje de realismo gótico de un cuervo con plumas detalladas y sombreado negro y gris impecable.',
    description: 'Un detallado tatuaje de realismo en negro y gris de un cuervo gótico con intrincados detalles en las plumas, con un fondo de estudio oscuro y temperamental. El puntillismo y el detalle de las alas acentúan la anatomía física.'
  },
  {
    id: 'geom',
    title: 'GEOMETRIC VOID (VACÍO GEOMÉTRICO)',
    category: 'MINIMALIST',
    session: 'SESIÓN 12',
    image: 'CjY4DVp',
    alt: 'Patrones geométricos intrincados en el antebrazo con líneas finas y limpias.',
    description: 'Intrincados patrones geométricos y líneas de geometría sagrada en el antebrazo. Realizado en tinta negra ultra nítida con un espaciado de alta densidad para crear profundidad y patrones de espacio negativo.'
  },
  {
    id: 'bio-skull',
    title: 'BIO-SKULL ARCHIVE (ARCHIVO BIO-CALAVERA)',
    category: 'TRADITIONAL',
    session: 'SESIÓN 08',
    image: 'CjY6JJn',
    alt: 'Pieza gigante de calavera biomecánica en la espalda, sombreado en gris de alto contraste.',
    description: 'Un masivo y detallado tatuaje de espalda completa que fusiona un cráneo mecánico biomecánico con alas orgánicas. Utiliza estilos de sombreado de tinta oscura de múltiples capas y negros profundos para estructurar la columna y los músculos intercostales.'
  },
  {
    id: 'chrysanthemum',
    title: 'CRISANTEMO EN SOMBRAS',
    category: 'BLACKWORK',
    session: 'SESIÓN 15',
    image: 'CjY4biN',
    alt: 'Tatuaje de flor de crisantemo oriental con degradados y whipshading de alta precisión.',
    description: 'Crisantemo tradicional japonés reinterpretado bajo una óptica oscura y contemporánea. Cuenta con sombreado de arrastre (whipshading) y líneas gruesas que otorgan un contraste sólido y duradero.'
  },
  {
    id: 'snake',
    title: 'SNAKE ARCHIVE (SNAKE EDIT)',
    category: 'TRADITIONAL',
    session: 'SESIÓN 19',
    image: 'CjY69UX',
    alt: 'Serpiente detallada con sombreados nítidos.',
    description: 'Diseño tradicional americano con líneas audaces y negros súper saturados. La fluidez de la serpiente está adaptada para envolver el contorno anatómico con un movimiento orgánico.'
  },
  {
    id: 'chronos',
    title: 'CHRONOS METER (DISEÑO CHRONOS)',
    category: 'MINIMALIST',
    session: 'SESIÓN 21',
    image: 'CjY6qs2',
    alt: 'Diseño minimalista conceptual con líneas nítidas.',
    description: 'Composición de abstracción moderna inspirada en el flujo del tiempo. Líneas extremadamente finas y detalles micro-puntillistas para un acabado elegante e impecable.'
  },
  {
    id: 'abstract-void',
    title: 'VACÍO ABSTRACTO',
    category: 'MINIMALIST',
    session: 'SESIÓN 07',
    image: 'CjY63bf',
    alt: 'Composición abstracta en negro.',
    description: 'Exploración del contraste puro utilizando bloques de negro sólido y tramas geométricas. Ideal para proyectos de alta densidad visual.'
  },
  {
    id: 'precision-dots',
    title: 'PUNTILLISMO DE PRECISIÓN',
    category: 'BLACKWORK',
    session: 'SESIÓN 01',
    image: 'CjY4pfI',
    alt: 'Demostración de sombreado por puntos de altísima calidad.',
    description: 'Muestra conceptual de la técnica de puntillismo del estudio. Cada punto está calibrado individualmente con el voltaje de la máquina de bobinas clásica para generar transiciones de luz perfectas.'
  },
  {
    id: 'dark-realism',
    title: 'REALISMO OSCURO',
    category: 'TRADITIONAL',
    session: 'SESIÓN 03',
    image: 'CjY4ylt',
    alt: 'Arte gótico oscuro y surrealista.',
    description: 'Fusión de elementos realistas de retratos con distorsiones góticas y texturas orgánicas rústicas. Una verdadera obra de autor.'
  }
];

export default function Portfolio({ onSelectStyle }: PortfolioProps) {
  const [selectedCategory, setSelectedCategory] = React.useState<StyleCategory>('ALL');
  const [activeItem, setActiveItem] = React.useState<PortfolioItem | null>(null);

  const filteredItems = PORTFOLIO_DATA.filter((item) => {
    if (selectedCategory === 'ALL') return true;
    return item.category === selectedCategory;
  });

  return (
    <section className="py-24 px-6 md:px-16 bg-background border-t border-white/5" id="portfolio">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-white/5 pb-6">
          <div className="text-left space-y-1">
            <span className="font-mono text-xs font-bold text-primary tracking-widest block uppercase">
              01 / RECIENTES
            </span>
            <h2 className="font-headline text-3xl md:text-4xl font-black uppercase tracking-tight text-primary">
              Portafolio
            </h2>
          </div>

          {/* Filter Tags */}
          <div className="flex flex-wrap gap-2">
            {(['ALL', 'TRADITIONAL', 'BLACKWORK', 'MINIMALIST'] as StyleCategory[]).map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2 border font-mono text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer rounded-full ${
                  selectedCategory === category
                    ? 'bg-primary text-background border-primary font-bold hover:scale-[1.03]'
                    : 'bg-transparent text-on-surface-variant border-white/10 hover:border-white/30 hover:text-primary'
                }`}
              >
                {category === 'ALL' ? 'TODOS' : category === 'TRADITIONAL' ? 'TRADICIONAL' : category === 'MINIMALIST' ? 'MINIMALISTA' : category}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                onClick={() => setActiveItem(item)}
                className="group relative overflow-hidden bg-surface-container cursor-pointer border border-white/10 flex flex-col justify-between rounded-2xl h-[450px]"
              >
                {/* Background Image Showcase */}
                <div className="absolute inset-0 z-0">
                  <SafeImage
                    id={item.image}
                    className="w-full h-full object-cover brightness-[0.7] group-hover:scale-105 transition-transform duration-500"
                    alt={item.title}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-black/30 to-transparent" />
                </div>

                {/* Content Overlay */}
                <div className="relative z-10 flex flex-col justify-between h-full p-6 text-left">
                  <div className="flex justify-between items-start">
                    <span className="font-mono text-[9px] bg-background/80 backdrop-blur-sm border border-white/10 px-2.5 py-1 text-white/60 uppercase rounded-full">
                      {item.category === 'TRADITIONAL' ? 'TRADICIONAL' : item.category === 'MINIMALIST' ? 'MINIMALISTA' : item.category}
                    </span>
                    <span className="font-mono text-[9px] bg-primary/90 text-background px-2.5 py-1 font-bold uppercase rounded-full">
                      {item.session}
                    </span>
                  </div>

                  <div className="space-y-1.5 mt-auto bg-black/40 backdrop-blur-xs p-3.5 rounded-xl border border-white/5">
                    <h3 className="font-headline text-lg font-black uppercase text-white group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="font-sans text-xs text-white/80 line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Magnify hover icon indicator */}
                <div className="absolute top-4 right-4 p-2 bg-black/60 rounded-full border border-white/15 opacity-0 group-hover:opacity-100 transition-all scale-90 group-hover:scale-100 z-20">
                  <Focus className="w-4 h-4 text-white" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Dynamic Lightbox details modal */}
      <AnimatePresence>
        {activeItem && (
          <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveItem(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
            />

            {/* Content card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-4xl bg-background border border-white/15 shadow-2xl shadow-black/85 z-10 grid grid-cols-1 md:grid-cols-2 max-h-[90vh] overflow-hidden rounded-2xl"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveItem(null)}
                className="absolute top-4 right-4 z-20 p-2 bg-black/60 hover:bg-black/90 border border-white/10 text-primary transition-all flex items-center justify-center cursor-pointer rounded-full"
                aria-label="Close Lightbox"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Left Column: Image view */}
              <div className="relative h-[300px] md:h-full bg-black overflow-hidden flex flex-col justify-center items-center border-r border-white/5">
                <SafeImage
                  id={activeItem.image}
                  className="w-full h-full object-cover"
                  alt={activeItem.title}
                />
                <span className="absolute bottom-4 left-4 bg-black/75 px-3 py-1 font-mono text-[10px] text-white/70 uppercase border border-white/10 rounded-full">
                  {activeItem.session}
                </span>
              </div>

              {/* Right Column: Spec card */}
              <div className="p-6 md:p-10 flex flex-col justify-between space-y-6 overflow-y-auto">
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-white/50 tracking-wider border border-white/10 px-2.5 py-1 bg-white/5 uppercase rounded-full">
                      {activeItem.category === 'TRADITIONAL' ? 'TRADICIONAL' : activeItem.category === 'MINIMALIST' ? 'MINIMALISTA' : activeItem.category}
                    </span>
                  </div>

                  <h3 className="font-headline text-3xl font-black uppercase italic text-primary leading-tight">
                    {activeItem.title}
                  </h3>

                  <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
                    {activeItem.description}
                  </p>

                  <div className="space-y-3 pt-4 border-t border-white/10">
                    <div className="flex justify-between font-mono text-[11px] uppercase pb-1.5 border-b border-white/5">
                      <span className="text-white/45">Artista del Tatuaje</span>
                      <span className="text-primary">CGA.4ART</span>
                    </div>
                    <div className="flex justify-between font-mono text-[11px] uppercase pb-1.5 border-b border-white/5">
                      <span className="text-white/45">Tipo de Tinta</span>
                      <span className="text-primary">Dynamic Blackwood Charcoal</span>
                    </div>
                    <div className="flex justify-between font-mono text-[11px] uppercase">
                      <span className="text-white/45">Duración Promedio</span>
                      <span className="text-primary">4.5 Horas</span>
                    </div>
                  </div>
                </div>

                {/* Action button inside details */}
                <button
                  onClick={() => {
                    onSelectStyle(activeItem.category);
                    setActiveItem(null);
                    const bookingSection = document.getElementById('booking');
                    if (bookingSection) {
                      bookingSection.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="w-full bg-primary text-background font-mono text-xs uppercase font-bold py-4 tracking-wider rounded-full hover:bg-white hover:text-black hover:scale-[1.02] duration-300 transition-all text-center border border-primary cursor-pointer"
                >
                  Consultar por este Estilo
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
