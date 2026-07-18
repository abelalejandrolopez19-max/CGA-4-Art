import React from 'react';
import { Menu, X, Shield } from 'lucide-react';
import logoImg from '../imagenes/logo.png';

interface HeaderProps {
  onOpenBooking: () => void;
  onOpenAdmin: () => void;
  bookingsCount: number;
}

export default function Header({ onOpenBooking, onOpenAdmin, bookingsCount }: HeaderProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-md border-b border-zinc-200/80 px-6 md:px-16 py-3 flex justify-between items-center transition-all duration-350 shadow-sm">
      {/* Brand Logo */}
      <a 
        href="#"
        className="flex items-center gap-3 font-headline text-2xl md:text-3xl font-black tracking-tighter text-zinc-900 uppercase select-none cursor-pointer"
      >
        <img 
          src={logoImg} 
          alt="CGA.4ART Logo" 
          className="h-16 w-auto max-w-[200px] object-contain rounded-lg" 
          referrerPolicy="no-referrer"
        />
      </a>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center gap-10">
        <a className="text-zinc-800 font-bold hover:text-zinc-500 transition-colors font-mono text-xs uppercase tracking-widest" href="#portfolio">Portafolio</a>
        <a className="text-zinc-800 font-bold hover:text-zinc-500 transition-colors font-mono text-xs uppercase tracking-widest" href="#booking">Reservas</a>
        <a className="text-zinc-800 font-bold hover:text-zinc-500 transition-colors font-mono text-xs uppercase tracking-widest" href="#contact">Contacto</a>
      </nav>

      {/* Action Buttons */}
      <div className="hidden md:flex items-center gap-4">
        {/* Hidden Admin Entry Icon for owner */}
        <button
          onClick={onOpenAdmin}
          className="p-2 border border-zinc-200/80 hover:border-zinc-400 hover:bg-zinc-50 text-zinc-500 hover:text-zinc-800 transition-all relative cursor-pointer rounded-full"
          title="Portal de Administración"
        >
          <Shield className="w-4 h-4" />
          {bookingsCount > 0 && (
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-rose-500 rounded-full" />
          )}
        </button>

        <button 
          onClick={onOpenBooking}
          className="bg-zinc-900 text-white font-mono text-xs uppercase font-bold px-6 py-2.5 tracking-wider rounded-full hover:bg-black hover:scale-[1.03] transition-all cursor-pointer"
        >
          Reservar Turno
        </button>
      </div>

      {/* Mobile Toggle */}
      <div className="flex items-center gap-3 md:hidden">
        <button
          onClick={onOpenAdmin}
          className="p-2 border border-zinc-200/80 hover:border-zinc-400 hover:bg-zinc-50 text-zinc-500 hover:text-zinc-800 transition-all relative cursor-pointer rounded-full"
          title="Portal de Administración"
        >
          <Shield className="w-4 h-4" />
          {bookingsCount > 0 && (
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-rose-500 rounded-full animate-pulse" />
          )}
        </button>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 border border-zinc-200/80 hover:border-zinc-400 text-zinc-800 transition-all cursor-pointer rounded-full bg-zinc-50"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-white border-b border-zinc-200/80 z-40 p-6 flex flex-col gap-6 animate-fade-in md:hidden shadow-lg">
          <nav className="flex flex-col gap-4">
            <a 
              className="text-zinc-800 hover:text-zinc-500 font-bold transition-colors font-mono text-xs uppercase tracking-widest py-2 border-b border-zinc-100" 
              href="#portfolio"
              onClick={() => setIsOpen(false)}
            >
              Portafolio
            </a>
            <a 
              className="text-zinc-800 hover:text-zinc-500 font-bold transition-colors font-mono text-xs uppercase tracking-widest py-2 border-b border-zinc-100" 
              href="#booking"
              onClick={() => setIsOpen(false)}
            >
              Reservas
            </a>
            <a 
              className="text-zinc-800 hover:text-zinc-500 font-bold transition-colors font-mono text-xs uppercase tracking-widest py-2" 
              href="#contact"
              onClick={() => setIsOpen(false)}
            >
              Contacto
            </a>
          </nav>
          
          <button 
            onClick={() => {
              setIsOpen(false);
              onOpenBooking();
            }}
            className="w-full bg-zinc-900 text-white font-mono text-xs uppercase font-bold py-3.5 tracking-wider text-center rounded-full hover:bg-black transition-all cursor-pointer"
          >
            Reservar Turno
          </button>
        </div>
      )}
    </header>
  );
}
