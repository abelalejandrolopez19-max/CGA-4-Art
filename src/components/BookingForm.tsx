import React from 'react';
import { Booking } from '../types';
import { Check, Calendar, ArrowRight, User, Instagram, Sparkles, AlertCircle, FileText } from 'lucide-react';
import { motion } from 'motion/react';

interface BookingFormProps {
  onSubmitBooking: (booking: Omit<Booking, 'id' | 'createdAt' | 'status'>) => void;
  selectedStyleFromGallery: string;
}

export default function BookingForm({ onSubmitBooking, selectedStyleFromGallery }: BookingFormProps) {
  const [name, setName] = React.useState('');
  const [contact, setContact] = React.useState('');
  const [instagram, setInstagram] = React.useState('');
  const [style, setStyle] = React.useState('BLACKWORK');
  const [size, setSize] = React.useState('Medium (10-20cm)');
  const [sessionType, setSessionType] = React.useState('HALF_DAY');
  const [inkPalette, setInkPalette] = React.useState('BLACK_GREY');
  const [placement, setPlacement] = React.useState('');
  const [idea, setIdea] = React.useState('');
  const [preferredDate, setPreferredDate] = React.useState('');
  const [isSubmitted, setIsSubmitted] = React.useState(false);

  // Sync state if a selection is made in the portfolio lightbox
  React.useEffect(() => {
    if (selectedStyleFromGallery) {
      setStyle(selectedStyleFromGallery);
    }
  }, [selectedStyleFromGallery]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !idea.trim()) {
      alert('Por favor completa Nombre, Contacto y el Concepto del Tatuaje.');
      return;
    }

    onSubmitBooking({
      name,
      contact,
      instagram: instagram || 'Not specified',
      style,
      size,
      sessionType,
      inkPalette,
      placement: placement || 'To Be Discussed',
      idea,
      preferredDate: preferredDate || 'Flexible'
    });

    setIsSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setContact('');
    setInstagram('');
    setStyle('BLACKWORK');
    setSize('Medium (10-20cm)');
    setSessionType('HALF_DAY');
    setInkPalette('BLACK_GREY');
    setPlacement('');
    setIdea('');
    setPreferredDate('');
    setIsSubmitted(false);
  };

  const bookingSteps = [
    {
      num: "01",
      title: "1. Solicitud",
      desc: "Completa el formulario detallando tu concepto, tamaño aproximado y zona del cuerpo."
    },
    {
      num: "02",
      title: "2. Presupuesto",
      desc: "Analizamos tu propuesta y te enviamos las opciones de sesiones y cotización estimada vía WhatsApp."
    },
    {
      num: "03",
      title: "3. Reserva",
      desc: "Para confirmar tu fecha en la agenda, se abona una seña reembolsable únicamente bajo aviso previo de 48hs."
    },
    {
      num: "04",
      title: "4. Diseño y Turno",
      desc: "Diseñamos la pieza final junto a vos el día de tu turno para garantizar un calce anatómico perfecto."
    }
  ];

  return (
    <section className="py-24 px-6 md:px-16 bg-surface-container-lowest" id="booking">
      <div className="max-w-6xl mx-auto space-y-16">
        
        {/* Step-by-Step Booking Process Block */}
        <div className="space-y-8 text-left">
          <div className="space-y-2">
            <span className="font-mono text-xs font-bold text-primary tracking-widest block uppercase">
              04 / RESERVA DE TURNOS
            </span>
            <h2 className="font-headline text-4xl md:text-5xl font-black uppercase italic tracking-tight text-primary">
              Proceso de Reserva
            </h2>
            <p className="font-sans text-sm text-on-surface-variant max-w-2xl">
              Conocé cómo trabajamos desde tu idea inicial hasta la sesión final de tatuaje. Transparencia y dedicación profesional.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bookingSteps.map((step, idx) => (
              <div 
                key={idx} 
                className="border border-white/10 p-6 bg-background relative flex flex-col justify-between h-48 hover:border-primary/30 transition-all duration-300 rounded-xl"
              >
                <span className="font-headline text-3xl font-black text-white/10 absolute top-4 right-6 select-none">
                  {step.num}
                </span>
                <div className="space-y-2 pt-2">
                  <h4 className="font-headline text-md font-bold text-primary uppercase tracking-tight">
                    {step.title}
                  </h4>
                  <p className="font-sans text-[11px] sm:text-xs text-on-surface-variant leading-relaxed">
                    {step.desc}
                  </p>
                </div>
                <div className="w-6 h-[1px] bg-primary/40 mt-4" />
              </div>
            ))}
          </div>
        </div>

        {/* Booking Form Layout */}
        <div className="max-w-4xl mx-auto border border-white/10 p-6 sm:p-12 bg-background relative overflow-hidden rounded-2xl shadow-xl shadow-black/80">

          {!isSubmitted ? (
            <div>
              <div className="text-center mb-12 space-y-2">
                <h3 className="font-headline text-3xl md:text-4xl font-black uppercase tracking-tight text-primary">
                  Formulario de Consulta
                </h3>
                <p className="font-mono text-xs text-on-surface-variant uppercase tracking-widest">
                  CONSULTAR DISPONIBILIDAD DE TURNOS
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-8 text-left">
                
                {/* Row 1: Name and WhatsApp Contact */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="font-mono text-[10px] md:text-xs uppercase text-white/50 block tracking-wider">
                      Nombre Completo *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                      <input
                        type="text"
                        required
                        placeholder="EJ. AGUSTÍN INFANTE"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-white/5 border border-white/15 rounded-xl pl-10 pr-4 py-3 text-sm md:text-base text-primary placeholder-white/20 focus:outline-none focus:border-primary transition-all font-mono"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="font-mono text-[10px] md:text-xs uppercase text-white/50 block tracking-wider">
                      WhatsApp de Contacto (Con Código de Área) *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="EJ. +54 9 221 582-4329"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-sm md:text-base text-primary placeholder-white/20 focus:outline-none focus:border-primary transition-all font-mono"
                    />
                  </div>
                </div>

                {/* Row 2: Instagram (Crucial for tattoo consulting!) & Preferred Style */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="font-mono text-[10px] md:text-xs uppercase text-white/50 block tracking-wider">
                      Cuenta de Instagram (Usuario)
                    </label>
                    <div className="relative">
                      <Instagram className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                      <input
                        type="text"
                        placeholder="EJ. @lucas_benitez"
                        value={instagram}
                        onChange={(e) => setInstagram(e.target.value)}
                        className="w-full bg-white/5 border border-white/15 rounded-xl pl-10 pr-4 py-3 text-sm md:text-base text-primary placeholder-white/20 focus:outline-none focus:border-primary transition-all font-mono"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="font-mono text-[10px] md:text-xs uppercase text-white/50 block tracking-wider">
                      Estilo Elegido para el Tatuaje
                    </label>
                    <select
                      value={style}
                      onChange={(e) => setStyle(e.target.value)}
                      className="w-full bg-white/5 border border-white/15 py-3 px-4 text-xs md:text-sm text-primary focus:outline-none focus:border-primary transition-all font-mono uppercase rounded-xl cursor-pointer"
                    >
                      <option value="BLACKWORK">Blackwork (Puntillismo & Sombreado Whipshade)</option>
                      <option value="REALISM">Realismo (Negro & Gris / Retratos)</option>
                      <option value="MINIMALIST">Minimalista (Línea Fina & Geometría)</option>
                      <option value="TRADITIONAL">Tradicional (Líneas Sólidas & Clásico)</option>
                      <option value="OTHER">Otro Estilo Artístico</option>
                    </select>
                  </div>
                </div>

                {/* Row 3: Session Type & Ink Palette */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="font-mono text-[10px] md:text-xs uppercase text-white/50 block tracking-wider">
                      Tipo de Sesión / Duración *
                    </label>
                    <select
                      value={sessionType}
                      onChange={(e) => setSessionType(e.target.value)}
                      className="w-full bg-white/5 border border-white/15 py-3 px-4 text-xs md:text-sm text-primary focus:outline-none focus:border-primary transition-all font-mono uppercase rounded-xl cursor-pointer"
                    >
                      <option value="FULL_DAY">Día Completo (6-8 horas - Manga entera, espalda, pecho)</option>
                      <option value="HALF_DAY">Media Sesión (3-4 horas - Antebrazo, pierna, hombro)</option>
                      <option value="MINI_SESSION">Mini / Línea Fina (1-2 horas - Tatuaje chico, letras)</option>
                      <option value="CONSULTATION">Charla de Consulta en el Estudio (30 min)</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="font-mono text-[10px] md:text-xs uppercase text-white/50 block tracking-wider">
                      Paleta de Tinta / Pigmentos
                    </label>
                    <select
                      value={inkPalette}
                      onChange={(e) => setInkPalette(e.target.value)}
                      className="w-full bg-white/5 border border-white/15 py-3 px-4 text-xs md:text-sm text-primary focus:outline-none focus:border-primary transition-all font-mono uppercase rounded-xl cursor-pointer"
                    >
                      <option value="BLACK_GREY">Negro & Gris Puro / Sombreado Carbón</option>
                      <option value="RED_BLACK">Dual-Tone Brutalista Rojo & Negro</option>
                      <option value="FINE_COLOR">Detalles Finos de Color / Acuarela</option>
                      <option value="SOLID_BLACK">Negro Sólido Opaco de Alta Densidad</option>
                    </select>
                  </div>
                </div>

                {/* Row 4: Placement Area and Preferred Date */}
                <div className="grid-cols-1 md:grid-cols-2 grid gap-6">
                  <div className="space-y-2">
                    <label className="font-mono text-[10px] md:text-xs uppercase text-white/50 block tracking-wider">
                      Zona del Cuerpo a Tatuar
                    </label>
                    <input
                      type="text"
                      placeholder="EJ. ANTEBRAZO, HOMBRO, GEMELO, PECHO"
                      value={placement}
                      onChange={(e) => setPlacement(e.target.value)}
                      className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-sm text-primary placeholder-white/20 focus:outline-none focus:border-primary transition-all font-mono"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="font-mono text-[10px] md:text-xs uppercase text-white/50 block tracking-wider">
                      Fecha Preferida / Estimada
                    </label>
                    <input
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-sm text-primary focus:outline-none focus:border-primary transition-all font-mono uppercase cursor-pointer"
                    />
                  </div>
                </div>

                {/* Concept textarea */}
                <div className="space-y-2">
                  <label className="font-mono text-[10px] md:text-xs uppercase text-white/50 block tracking-wider">
                    Idea y Concepto del Tatuaje *
                  </label>
                  <textarea
                    required
                    placeholder="DESCRIBÍ TU VISIÓN (EL CONCEPTO GENERAL, TAMAÑO APROXIMADO EN CM, DETALLES ARTÍSTICOS DE TU PREFERENCIA)..."
                    value={idea}
                    onChange={(e) => setIdea(e.target.value)}
                    className="w-full bg-white/5 border border-white/15 rounded-xl p-4 text-sm md:text-base text-primary placeholder-white/20 focus:outline-none focus:border-primary transition-all resize-none h-32"
                  />
                  <div className="flex gap-2 items-center text-[11px] text-white/40 pt-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>Diseñamos la pieza final junto a vos en el estudio el mismo día de la sesión basándonos en tus referencias.</span>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-primary text-background py-4 font-headline text-lg md:text-xl uppercase font-black rounded-full hover:bg-white hover:text-black hover:scale-[1.01] transition-all duration-300 cursor-pointer text-center border-2 border-primary"
                >
                  Enviar Solicitud de Reserva
                </button>
              </form>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-8 space-y-8 text-left"
            >
              <div className="flex justify-center">
                <div className="w-16 h-16 rounded-full bg-primary text-background flex items-center justify-center border-2 border-primary">
                  <Check className="w-8 h-8 font-black" />
                </div>
              </div>

              <div className="space-y-2 text-center">
                <h3 className="font-headline text-3xl font-black uppercase text-primary italic">
                  Solicitud Enviada
                </h3>
                <p className="font-mono text-xs text-emerald-400 uppercase tracking-widest">
                  SOLICITUD DE TURNO REGISTRADA CON ÉXITO
                </p>
              </div>

              <div className="bg-surface-container border border-white/10 p-6 space-y-4 max-w-lg mx-auto text-sm rounded-xl">
                <p className="font-sans text-on-surface-variant leading-relaxed text-center sm:text-left">
                  Gracias, <strong className="text-primary uppercase">{name}</strong>. Tu consulta para un diseño de estilo{' '}
                  <strong className="text-primary">{style}</strong> ({size}) ha sido agendada para revisión.
                </p>
                <div className="border-t border-white/10 pt-4 font-mono text-[11px] text-white/40 uppercase space-y-1">
                  <div>Fecha Preferida: {preferredDate || 'Flexible'}</div>
                  <div>Usuario de Instagram: {instagram || 'No especificado'}</div>
                  <div>Tipo de Sesión: {sessionType}</div>
                  <div>Datos de Contacto: {contact}</div>
                  <div>Estado: En Revisión</div>
                </div>
              </div>

              <p className="font-sans text-xs text-on-surface-variant text-center max-w-md mx-auto leading-relaxed">
                CGA.4ART revisará tu propuesta de diseño y te responderá por WhatsApp dentro de las próximas 24 a 48 horas con presupuestos estimados y fechas disponibles.
              </p>

              <div className="text-center pt-4">
                <button
                  onClick={handleReset}
                  className="inline-flex items-center gap-2 border border-white/20 hover:border-primary text-on-surface-variant hover:text-primary font-mono text-xs uppercase px-5 py-2.5 rounded-full transition-all cursor-pointer"
                >
                  Enviar otra Consulta <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
