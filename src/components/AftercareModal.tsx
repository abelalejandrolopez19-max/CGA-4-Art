import React from 'react';
import { X, ShieldAlert, CheckCircle, Flame, Droplets, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AftercareModalProps {
  isOpen: boolean;
  onClose: () => void;
  tab: 'aftercare' | 'policy';
}

export default function AftercareModal({ isOpen, onClose, tab: initialTab }: AftercareModalProps) {
  const [activeTab, setActiveTab] = React.useState<'aftercare' | 'policy'>(initialTab);

  React.useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab, isOpen]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/85 backdrop-blur-sm"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-3xl bg-surface border border-white/15 shadow-2xl shadow-black/85 z-10 flex flex-col max-h-[85vh] overflow-hidden rounded-2xl"
        >
          {/* Header */}
          <div className="flex border-b border-white/10 p-4 justify-between items-center gap-4 bg-surface-container">
            <div className="flex bg-black/40 p-1 rounded-full border border-white/10 w-full sm:w-auto">
              <button
                onClick={() => setActiveTab('aftercare')}
                className={`flex-1 sm:flex-initial py-2 px-5 rounded-full font-mono font-bold text-xs uppercase tracking-wider transition-all cursor-pointer ${
                  activeTab === 'aftercare' ? 'bg-primary text-background' : 'hover:bg-white/5 text-on-surface'
                }`}
              >
                Guía de Cuidados
              </button>
              <button
                onClick={() => setActiveTab('policy')}
                className={`flex-1 sm:flex-initial py-2 px-5 rounded-full font-mono font-bold text-xs uppercase tracking-wider transition-all cursor-pointer ${
                  activeTab === 'policy' ? 'bg-primary text-background' : 'hover:bg-white/5 text-on-surface'
                }`}
              >
                Políticas del Estudio
              </button>
            </div>
            <button
              onClick={onClose}
              className="p-2 border border-white/15 hover:border-primary text-primary transition-colors rounded-full flex items-center justify-center cursor-pointer bg-black/20"
              aria-label="Cerrar modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8 font-sans">
            {activeTab === 'aftercare' ? (
              <div className="space-y-8">
                <div>
                  <h3 className="font-headline text-2xl font-black italic uppercase tracking-tight text-primary mb-2 flex items-center gap-2">
                    <CheckCircle className="w-6 h-6 text-primary shrink-0" />
                    Ritual de Cicatrización Óptimo
                  </h3>
                  <p className="text-on-surface-variant font-sans text-sm md:text-base leading-relaxed">
                    Un tatuaje es una inversión en tu piel. Los primeros 14 días son críticos para preservar la profundidad, el sombreado whipshade y los negros intensos de tu nueva pieza. Seguí estas instrucciones detalladamente.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Phase 1 */}
                  <div className="border border-white/10 p-5 bg-surface-container flex flex-col gap-3 rounded-xl">
                    <div className="flex justify-between items-center border-b border-white/10 pb-2">
                      <span className="font-mono text-xs font-bold text-primary">FASE 01</span>
                      <Flame className="w-4 h-4 text-white/50" />
                    </div>
                    <h4 className="font-mono text-sm font-bold uppercase text-primary">Días 1 - 3</h4>
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      Mantené el parche protector (tipo 'second skin') colocado entre 24 y 70 horas según las indicaciones. Es normal que acumule líquido debajo. Al retirarlo, lavá con agua estéril tibia y jabón neutro sin fragancia.
                    </p>
                  </div>

                  {/* Phase 2 */}
                  <div className="border border-white/10 p-5 bg-surface-container flex flex-col gap-3 rounded-xl">
                    <div className="flex justify-between items-center border-b border-white/10 pb-2">
                      <span className="font-mono text-xs font-bold text-primary">FASE 02</span>
                      <Droplets className="w-4 h-4 text-white/50" />
                    </div>
                    <h4 className="font-mono text-sm font-bold uppercase text-primary">Días 4 - 10</h4>
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      Aplicá una capa sumamente fina de crema regeneradora o panthenol dos veces al día. No sobrehidrates la zona. La piel comenzará a pelarse y picar. Por nada del mundo arranques las cascaritas ni te rasques.
                    </p>
                  </div>

                  {/* Phase 3 */}
                  <div className="border border-white/10 p-5 bg-surface-container flex flex-col gap-3 rounded-xl">
                    <div className="flex justify-between items-center border-b border-white/10 pb-2">
                      <span className="font-mono text-xs font-bold text-primary">FASE 03</span>
                      <Calendar className="w-4 h-4 text-white/50" />
                    </div>
                    <h4 className="font-mono text-sm font-bold uppercase text-primary">Días 11 - 30</h4>
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      Tu tatuaje ya está cicatrizado en la superficie, pero sigue curando por dentro. Continuá hidratándolo, evitá la exposición solar directa y no vayas a piletas, mar, saunas o baños de inmersión.
                    </p>
                  </div>
                </div>

                <div className="border border-error/25 p-5 bg-error-container/10 flex gap-4 rounded-xl">
                  <ShieldAlert className="w-6 h-6 text-error shrink-0" />
                  <div>
                    <h4 className="font-mono text-xs font-bold uppercase text-error mb-1">PROHIBICIONES ESTRICTAS</h4>
                    <ul className="text-xs text-on-surface-variant list-disc list-inside space-y-1 leading-relaxed">
                      <li>NO te expongas al sol directo ni uses camas solares por al menos 4 semanas.</li>
                      <li>NO sumerjas el tatuaje en piletas, mar, saunas o baños de inmersión.</li>
                      <li>NO uses ropa sintética ajustada, evitá el roce constante y el sudor excesivo por 7 días.</li>
                      <li>NUNCA te arranques las cascaritas ni te rasques, ya que removería la tinta de puntillismo dejando espacios en blanco.</li>
                    </ul>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-8">
                <div>
                  <h3 className="font-headline text-2xl font-black italic uppercase tracking-tight text-primary mb-2 flex items-center gap-2">
                    <ShieldAlert className="w-6 h-6 text-primary shrink-0" />
                    Reglas y Ética del Estudio
                  </h3>
                  <p className="text-on-surface-variant font-sans text-sm md:text-base leading-relaxed">
                    Al solicitar una consulta o confirmar un turno en CGA.4ART, aceptás respetar nuestro espacio de trabajo profesional, las normas de bioseguridad y los principios logísticos.
                  </p>
                </div>

                <div className="space-y-6">
                  {/* Rule 1 */}
                  <div className="flex gap-4 border-b border-white/10 pb-4">
                    <span className="font-mono text-sm font-bold text-primary border border-white/20 px-2 py-0.5 self-start bg-white/5 rounded-full">01</span>
                    <div>
                      <h4 className="font-mono text-sm font-bold uppercase text-primary mb-1">Límite de Edad Legal</h4>
                      <p className="text-xs text-on-surface-variant leading-relaxed">
                        Debés ser mayor de 18 años para tatuarte en nuestro estudio. Se requerirá mostrar tu DNI físico el día de tu turno. No se aceptan autorizaciones de padres para piezas de gran escala o zonas expuestas.
                      </p>
                    </div>
                  </div>

                  {/* Rule 2 */}
                  <div className="flex gap-4 border-b border-white/10 pb-4">
                    <span className="font-mono text-sm font-bold text-primary border border-white/20 px-2 py-0.5 self-start bg-white/5 rounded-full">02</span>
                    <div>
                      <h4 className="font-mono text-sm font-bold uppercase text-primary mb-1">Seña y Reprogramaciones</h4>
                      <p className="text-xs text-on-surface-variant leading-relaxed">
                        Para reservar tu turno, se requiere abonar una seña no reembolsable. Si necesitás reprogramar, debés avisar al menos con 48 horas de anticipación. Se permite una reprogramación por seña, de lo contrario la misma se perderá.
                      </p>
                    </div>
                  </div>

                  {/* Rule 3 */}
                  <div className="flex gap-4 pb-4">
                    <span className="font-mono text-sm font-bold text-primary border border-white/20 px-2 py-0.5 self-start bg-white/5 rounded-full">03</span>
                    <div>
                      <h4 className="font-mono text-sm font-bold uppercase text-primary mb-1">Esterilización y Seguridad</h4>
                      <p className="text-xs text-on-surface-variant leading-relaxed">
                        Trabajamos bajo los más estrictos estándares de bioseguridad clínica. Todas las agujas son descartables, vienen selladas en blíster médico y se abren frente a vos. Usamos tintas veganas premium homologadas internacionalmente.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-white/5 p-5 border border-white/10 text-center rounded-xl">
                  <p className="font-mono text-xs uppercase tracking-wider text-primary">
                    ¿Tenés dudas? Escribinos por WhatsApp para recibir asesoramiento personalizado inmediato.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Footer Actions */}
          <div className="border-t border-white/10 p-4 bg-surface-container flex justify-end">
            <button
              onClick={onClose}
              className="bg-primary text-background font-mono text-xs uppercase font-bold py-2.5 px-6 rounded-full hover:bg-white hover:text-black hover:scale-[1.03] transition-all cursor-pointer"
            >
              Cerrar Guía
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
