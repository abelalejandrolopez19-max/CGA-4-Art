import React from 'react';
import { ShieldAlert, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function PrepSection() {
  const [activeTab, setActiveTab] = React.useState<'BEFORE' | 'DAY_OF' | 'DESIGN'>('BEFORE');

  const beforeGuidelines = [
    {
      num: "01",
      title: "Sin alcohol ni aspirina",
      desc: "Evitá el alcohol, el consumo excesivo de cafeína y medicamentos anticoagulantes como la aspirina 24 horas antes. Estos diluyen la sangre, provocando un sangrado que reduce la saturación de la tinta."
    },
    {
      num: "02",
      title: "Hidratación de la piel",
      desc: "Tomá suficiente agua y aplicá crema hidratante en la zona todos los días durante los 3 a 5 días previos. La piel sana absorbe el pigmento con mayor definición y facilidad."
    },
    {
      num: "03",
      title: "Descanso y reservas",
      desc: "Dormí al menos 7-8 horas la noche anterior. Tu cuerpo necesita reservas completas de energía para tolerar el dolor e iniciar una rápida y óptima cicatrización."
    }
  ];

  const dayOfGuidelines = [
    {
      num: "01",
      title: "Alimentación previa",
      desc: "Consumí una comida sustanciosa y rica en carbohidratos 1 o 2 horas antes de tu sesión. Esto estabiliza tus niveles de azúcar en sangre y evita mareos o fatiga física."
    },
    {
      num: "02",
      title: "Ropa adecuada",
      desc: "Usá ropa suelta, cómoda y preferentemente oscura que permita descubrir la zona a tatuar fácilmente sin provocar roces dolorosos al terminar la sesión."
    },
    {
      num: "03",
      title: "Snacks y DNI",
      desc: "Traé bebidas hidratantes o snacks dulces para mantener la energía. Es indispensable presentar tu DNI físico en el estudio para realizar el procedimiento."
    }
  ];

  const designGuidelines = [
    {
      num: "01",
      title: "Calce anatómico",
      desc: "Imprimimos y finalizamos el diseño del stencil junto a vos en el estudio el mismo día de la sesión. Esto garantiza que se alinee y fluya orgánicamente con tu anatomía."
    },
    {
      num: "02",
      title: "Flexibilidad de tamaños",
      desc: "Ajustamos la escala en tiempo real e imprimimos múltiples pruebas para comparar en tu piel antes de transferir. Ningún diseño se realiza de forma apresurada."
    },
    {
      num: "03",
      title: "Estética propia",
      desc: "Fusionamos tus ideas y referencias con nuestra estética visual de contraste limpio, creando una obra totalmente exclusiva y adaptada para perdurar."
    }
  ];

  const currentGuidelines = activeTab === 'BEFORE' 
    ? beforeGuidelines 
    : activeTab === 'DAY_OF' 
      ? dayOfGuidelines 
      : designGuidelines;

  const tabs = [
    { id: 'BEFORE', label: 'El día anterior' },
    { id: 'DAY_OF', label: 'El día de la sesión' },
    { id: 'DESIGN', label: 'Proceso de diseño' }
  ] as const;

  return (
    <section className="py-28 px-6 md:px-16 bg-background border-t border-white/5" id="prep-guidelines">
      <div className="max-w-7xl mx-auto">
        
        {/* Editorial Title Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-20">
          <div className="lg:col-span-5 text-left">
            <span className="font-mono text-[10px] font-bold text-primary tracking-[0.25em] block uppercase mb-3">
              GUÍA DE PREPARACIÓN
            </span>
            <h2 className="font-headline text-3xl md:text-5xl font-black uppercase tracking-tight text-primary leading-none">
              Pautas esenciales
            </h2>
          </div>
          
          <div className="lg:col-span-7 text-left lg:pt-5">
            <p className="font-sans text-sm md:text-base text-on-surface-variant max-w-2xl leading-relaxed">
              El resultado final de una pieza depende en partes iguales del trabajo en el estudio y del cuidado previo. Seguí estas recomendaciones para optimizar tu experiencia.
            </p>
          </div>
        </div>

        {/* Minimalist Tabs Navigation */}
        <div className="flex flex-wrap gap-x-8 gap-y-4 border-b border-white/10 pb-4 mb-16 justify-start">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="relative pb-4 font-mono text-xs uppercase tracking-widest cursor-pointer focus:outline-none transition-colors"
                style={{ color: isActive ? 'var(--color-primary)' : 'rgba(255,255,255,0.4)' }}
              >
                <span>{tab.label}</span>
                {isActive && (
                  <motion.div 
                    layoutId="activeTabUnderline"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Clean Column Grid Layout - Avoiding typical SaaS Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-y-12 gap-x-12 lg:gap-x-16 text-left">
          <AnimatePresence mode="wait">
            {currentGuidelines.map((g, i) => (
              <motion.div
                key={`${activeTab}-${g.num}`}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="flex flex-col space-y-4 group"
              >
                {/* Thin top divider */}
                <div className="h-[1px] bg-white/10 w-full group-hover:bg-primary/30 transition-colors duration-300" />
                
                <div className="flex items-baseline justify-between pt-2">
                  <span className="font-mono text-xs text-white/30 group-hover:text-primary/70 transition-colors">
                    {g.num} //
                  </span>
                  <span className="font-mono text-[9px] text-white/20 uppercase tracking-widest">
                    {activeTab === 'BEFORE' ? 'PREVIO' : activeTab === 'DAY_OF' ? 'SESIÓN' : 'ESTUDIO'}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="font-headline text-lg font-bold text-primary uppercase tracking-tight">
                    {g.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                    {g.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Understated Notice Footnote */}
        <div className="mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row gap-6 items-start justify-between text-left">
          <div className="flex gap-3 items-center">
            <div className="w-2 h-2 rounded-full bg-rose-500 shrink-0" />
            <h4 className="font-mono text-xs font-bold text-rose-400 uppercase tracking-widest">
              Aviso Médico y de Salud
            </h4>
          </div>
          <p className="font-sans text-xs text-on-surface-variant max-w-4xl leading-relaxed md:text-right">
            Si tenés condiciones de salud preexistentes, alergias o cursás un embarazo, informanos antes de agendar. Tu bienestar es prioritario en cada parte de nuestro proceso.
          </p>
        </div>

      </div>
    </section>
  );
}
