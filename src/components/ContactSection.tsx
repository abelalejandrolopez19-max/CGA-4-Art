import React from 'react';
import { MessageSquare, Instagram, MapPin, Compass, ShieldAlert } from 'lucide-react';

export default function ContactSection() {
  return (
    <section className="py-24 px-6 md:px-16 bg-background border-t border-white/5" id="contact">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Column: Direct Links */}
        <div className="lg:col-span-5 space-y-12 text-left">
          <div className="space-y-2">
            <span className="font-mono text-xs font-bold text-primary tracking-widest block uppercase">
              03 / ENCONTRÁ EL ESTUDIO
            </span>
            <h2 className="font-headline text-4xl md:text-5xl font-black uppercase italic tracking-tight text-primary">
              Coordenadas del Estudio
            </h2>
          </div>

          <div className="space-y-8 pt-4">
            {/* WhatsApp */}
            <div className="space-y-2 group">
              <span className="font-mono text-xs font-bold text-primary uppercase tracking-widest block flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-white/50 group-hover:text-emerald-400 transition-colors" />
                WhatsApp
              </span>
              <a
                href="https://wa.me/5491137620755"
                target="_blank"
                rel="noreferrer"
                className="font-headline text-3xl sm:text-4xl font-extrabold hover:line-through transition-all text-primary block"
              >
                11 3762-0755
              </a>
            </div>

            {/* Instagram */}
            <div className="space-y-2 group">
              <span className="font-mono text-xs font-bold text-primary uppercase tracking-widest block flex items-center gap-2">
                <Instagram className="w-4 h-4 text-white/50 group-hover:text-pink-400 transition-colors" />
                Instagram
              </span>
              <a
                href="https://instagram.com/Cga.4art"
                target="_blank"
                rel="noreferrer"
                className="font-headline text-3xl sm:text-4xl font-extrabold hover:line-through transition-all text-primary block"
              >
                @Cga.4art
              </a>
            </div>

            {/* Studio Location */}
            <div className="space-y-2 group">
              <span className="font-mono text-xs font-bold text-primary uppercase tracking-widest block flex items-center gap-2">
                <MapPin className="w-4 h-4 text-white/50 group-hover:text-rose-500 transition-colors" />
                Dirección del Estudio
              </span>
              <p className="font-sans text-lg sm:text-xl text-on-surface-variant leading-relaxed">
                Calle 634 N° 3381,<br />El Pato, Provincia de Buenos Aires
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Clean Studio Hours & Map Access Card */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <div className="relative border border-white/10 p-8 sm:p-12 bg-black/40 overflow-hidden rounded-2xl flex flex-col justify-between gap-12 min-h-[360px] text-left">
            <div className="absolute inset-0 opacity-5 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
            
            <div className="space-y-6 relative z-10">
              <span className="font-mono text-[10px] text-white/40 tracking-[0.2em] uppercase block">
                [ Horarios e Ingreso ]
              </span>
              <div className="space-y-3 font-sans text-sm text-on-surface-variant">
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-white/60">Lunes a Sábado</span>
                  <span className="font-mono text-xs text-primary font-bold">10:00 — 20:00</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-white/60">Domingos y Feriados</span>
                  <span className="font-mono text-xs text-white/30">Cerrado</span>
                </div>
                <div className="flex justify-between pb-2">
                  <span className="text-white/60">Modalidad</span>
                  <span className="font-mono text-xs text-primary font-bold">Únicamente con turno</span>
                </div>
              </div>
            </div>

            <div className="space-y-4 relative z-10">
              <p className="font-sans text-xs text-white/40 leading-relaxed max-w-md">
                El estudio se encuentra ubicado en una zona residencial tranquila de El Pato, con estacionamiento cómodo y seguro sobre la calle pública.
              </p>
              <a
                href="https://maps.google.com/?q=Calle+634+3381,+El+Pato,+Provincia+de+Buenos+Aires"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-primary/30 transition-all px-5 py-2.5 rounded-full font-mono text-xs text-white uppercase tracking-wider cursor-pointer"
              >
                Abrir ubicación en Google Maps
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
