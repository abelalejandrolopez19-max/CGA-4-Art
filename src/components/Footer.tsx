import React from 'react';
import { ShieldAlert, BookOpen, Clock, Heart, ShieldCheck } from 'lucide-react';
import logoImg from '../imagenes/logo.png';

interface FooterProps {
  onOpenAftercare: () => void;
  onOpenPolicy: () => void;
  onOpenAdmin: () => void;
}

export default function Footer({ onOpenAftercare, onOpenPolicy, onOpenAdmin }: FooterProps) {
  return (
    <footer className="bg-white border-t border-zinc-200 pt-16 pb-12 px-6 md:px-16 text-left font-sans text-zinc-900">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
        
        {/* Column 1: Studio Identity */}
        <div className="lg:col-span-5 space-y-6">
          <div className="flex items-center gap-3">
            <img 
              src={logoImg} 
              alt="CGA.4ART Logo" 
              className="h-12 w-auto max-w-[150px] object-contain rounded-lg invert" 
              referrerPolicy="no-referrer"
            />
            <h2 className="font-headline text-3xl font-black tracking-tighter text-zinc-950 uppercase select-none">
              CGA.4ART
            </h2>
          </div>
          <p className="font-sans text-sm text-zinc-600 max-w-sm leading-relaxed">
            Dedicado a la evolución de la cultura del tatuaje a través de la maestría quirúrgica, la seguridad clínica y la subversión artística.
          </p>
          <div className="flex gap-4 font-mono text-[10px] text-zinc-400 uppercase">
            <span>EL PATO • BUENOS AIRES</span>
            <span>•</span>
            <span>EST. 2014</span>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="lg:col-span-3 space-y-4">
          <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-950">
            Enlaces Rápidos
          </h4>
          <ul className="space-y-2.5 font-mono text-xs uppercase tracking-wide">
            <li>
              <a href="https://instagram.com/Cga.4art" target="_blank" rel="noreferrer" className="text-zinc-600 hover:text-zinc-950 hover:underline transition-colors block">
                Instagram Feed
              </a>
            </li>
            <li>
              <a href="https://wa.me/5491137620755" target="_blank" rel="noreferrer" className="text-zinc-600 hover:text-zinc-950 hover:underline transition-colors block">
                Chat de WhatsApp
              </a>
            </li>
            <li>
              <button
                onClick={onOpenAftercare}
                className="text-zinc-600 hover:text-zinc-950 hover:underline transition-colors block text-left w-full cursor-pointer flex items-center gap-1.5"
              >
                <BookOpen className="w-3.5 h-3.5" /> Guía de Cuidados
              </button>
            </li>
            <li>
              <button
                onClick={onOpenPolicy}
                className="text-zinc-600 hover:text-zinc-950 hover:underline transition-colors block text-left w-full cursor-pointer flex items-center gap-1.5"
              >
                <ShieldAlert className="w-3.5 h-3.5" /> Políticas del Estudio
              </button>
            </li>
          </ul>
        </div>

        {/* Column 3: Studio Hours */}
        <div className="lg:col-span-4 space-y-4">
          <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-950 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-zinc-400" /> Horarios del Estudio
          </h4>
          <div className="space-y-2 font-mono text-xs uppercase tracking-wide">
            <div className="flex justify-between border-b border-zinc-100 pb-1">
              <span className="text-zinc-600">Lun - Sáb</span>
              <span className="text-zinc-950 font-bold">10:00 AM - 08:00 PM</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-600">Domingo</span>
              <span className="text-rose-600 font-bold">Cerrado</span>
            </div>
          </div>
          <div className="pt-2">
            <button
              onClick={onOpenAdmin}
              className="font-mono text-[9px] uppercase tracking-widest text-zinc-400 hover:text-zinc-950 hover:underline flex items-center gap-1 cursor-pointer"
            >
              <ShieldCheck className="w-3 h-3" /> Terminal de Administración
            </button>
          </div>
        </div>

      </div>

      {/* Footer Bottom copyright */}
      <div className="max-w-7xl mx-auto pt-8 border-t border-zinc-200 flex flex-col sm:flex-row justify-between items-center gap-4 font-mono text-[10px] text-zinc-400 uppercase tracking-widest text-center sm:text-left">
        <div>
          © {new Date().getFullYear()} ESTUDIO DE TATUAJES CGA.4ART. TODOS LOS DERECHOS RESERVADOS.
        </div>
        <div className="flex items-center gap-1">
          Hecho con <Heart className="w-3 h-3 text-zinc-900 fill-zinc-900 mx-1 animate-pulse" /> en El Pato, BA
        </div>
      </div>
    </footer>
  );
}
