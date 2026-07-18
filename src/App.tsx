import React from 'react';
import { Booking } from './types';
import Header from './components/Header';
import Hero from './components/Hero';
import Portfolio from './components/Portfolio';
import PrepSection from './components/PrepSection';
import BookingForm from './components/BookingForm';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import AftercareModal from './components/AftercareModal';
import AdminDashboard from './components/AdminDashboard';
import WhatsAppButton from './components/WhatsAppButton';
import { Flame, Droplets, Palette, ShieldCheck, Sparkles } from 'lucide-react';

const SEED_BOOKINGS: Booking[] = [
  {
    id: 'seed-1',
    name: 'Lucas Benitez',
    contact: '+54 9 11 5824-3329',
    instagram: '@lucas_benitez',
    style: 'MINIMALIST',
    size: 'Medium (10-20cm)',
    sessionType: 'HALF_DAY',
    inkPalette: 'FINE_COLOR',
    placement: 'Right Forearm',
    idea: 'I want a high-contrast geometric mandala representing balance, similar to the Geometric Void from your portfolio.',
    preferredDate: '2026-07-15',
    status: 'pending',
    createdAt: new Date(Date.now() - 3 * 3600 * 1000).toISOString() // 3 hours ago
  },
  {
    id: 'seed-2',
    name: 'Sofia Rossi',
    contact: 'sofia.rossi@gmail.com',
    instagram: '@sofia.tattooart',
    style: 'BLACKWORK',
    size: 'Large (Sleeve / Chest)',
    sessionType: 'FULL_DAY',
    inkPalette: 'BLACK_GREY',
    placement: 'Left Shoulder',
    idea: 'Detailed gothic dark raven clutching a vintage skull with stippling and heavy wash shadows.',
    preferredDate: '2026-08-01',
    status: 'confirmed',
    createdAt: new Date(Date.now() - 24 * 3600 * 1000).toISOString() // 1 day ago
  }
];

export default function App() {
  const [bookings, setBookings] = React.useState<Booking[]>([]);
  const [selectedStyle, setSelectedStyle] = React.useState('');
  const [modalState, setModalState] = React.useState<{ isOpen: boolean; tab: 'aftercare' | 'policy' }>({
    isOpen: false,
    tab: 'aftercare'
  });
  const [isAdminOpen, setIsAdminOpen] = React.useState(false);

  // Initialize and load bookings
  React.useEffect(() => {
    const saved = localStorage.getItem('cga4art_bookings');
    if (saved) {
      try {
        setBookings(JSON.parse(saved));
      } catch (e) {
        setBookings(SEED_BOOKINGS);
      }
    } else {
      setBookings(SEED_BOOKINGS);
      localStorage.setItem('cga4art_bookings', JSON.stringify(SEED_BOOKINGS));
    }
  }, []);

  const saveAndSetBookings = (newBookings: Booking[]) => {
    setBookings(newBookings);
    localStorage.setItem('cga4art_bookings', JSON.stringify(newBookings));
  };

  const handleAddBooking = (newBookingData: Omit<Booking, 'id' | 'createdAt' | 'status'>) => {
    const newBooking: Booking = {
      ...newBookingData,
      id: `booking-${Math.random().toString(36).substr(2, 9)}`,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    saveAndSetBookings([newBooking, ...bookings]);
  };

  const handleUpdateStatus = (id: string, status: 'confirmed' | 'cancelled') => {
    const updated = bookings.map((b) => (b.id === id ? { ...b, status } : b));
    saveAndSetBookings(updated);
  };

  const handleDeleteBooking = (id: string) => {
    const updated = bookings.filter((b) => b.id !== id);
    saveAndSetBookings(updated);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-background text-on-background font-sans min-h-screen selection:bg-primary selection:text-background overflow-x-hidden antialiased">
      {/* Navigation Header */}
      <Header
        onOpenBooking={() => scrollToSection('booking')}
        onOpenAdmin={() => setIsAdminOpen(true)}
        bookingsCount={bookings.filter((b) => b.status === 'pending').length}
      />

      {/* Hero Section */}
      <Hero />

      {/* Marquee / Text Stripe */}
      <div className="bg-primary text-background py-4 overflow-hidden whitespace-nowrap border-y-2 border-primary select-none">
        <div className="animate-marquee font-mono font-black uppercase tracking-widest text-lg sm:text-2xl">
          <span className="mx-10">CGA.4ART TATTOO STUDIO</span>
          <span className="mx-10">CALLE 634 N° 3381 - EL PATO</span>
          <span className="mx-10">TATUAJES PERSONALIZADOS EXCLUSIVOS</span>
          <span className="mx-10">ABIERTO DE 10AM A 8PM</span>
          <span className="mx-10">CGA.4ART TATTOO STUDIO</span>
          <span className="mx-10">CALLE 634 N° 3381 - EL PATO</span>
          <span className="mx-10">TATUAJES PERSONALIZADOS EXCLUSIVOS</span>
          <span className="mx-10">ABIERTO DE 10AM A 8PM</span>
        </div>
      </div>

      {/* Portfolio Gallery */}
      <Portfolio
        onSelectStyle={(style) => {
          setSelectedStyle(style);
        }}
      />

      {/* Studio Atmosphere Section */}
      <section className="relative min-h-[75vh] flex items-center justify-center overflow-hidden py-16 px-6">
        <div className="absolute inset-0 z-0">
          <div
            className="w-full h-full bg-cover bg-fixed bg-center brightness-[0.4]"
            style={{
              backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuATGUqg-dneypKW5Y9x_IoKWlTd9xQTaMDuKWCSgLAX4hpDt97twjl4vGe2LD50jfI2yBiGUq5pJWA8ZoGlqHDLMz3wR0rn3UZCS1ln5F81GIfKhaiAK9MrOpozvZm9nHr-UZLrsAZgN_I9aiF5njSu1NsQdEG3wZaRxURdjYTQ7Zs64mrTAGywh_17O-H2cv8oYI06I_-_aSzSpar_BsLHtVXEqi_e5SsxkjA36GaTxA13b32m8_yeNXh6CxLVhUc5HAbnPYDMkrVb')`
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background" />
        </div>

        <div className="relative z-10 text-center max-w-4xl mx-auto space-y-8 select-none">
          <span className="font-mono text-xs text-primary font-bold tracking-[0.5em] block uppercase">
            ATMÓSFERA
          </span>
          <h2 className="font-headline text-4xl sm:text-6xl font-black uppercase italic tracking-tight text-primary leading-none">
            Precisión & Ritual
          </h2>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-8 justify-center font-mono text-xs sm:text-sm uppercase tracking-wider">
            <div className="flex flex-col items-center gap-3 p-6 bg-black/45 border border-white/5 backdrop-blur-sm rounded-2xl">
              <ShieldCheck className="w-8 h-8 text-primary" />
              <span className="font-bold">Bioseguridad</span>
            </div>
            <div className="flex flex-col items-center gap-3 p-6 bg-black/45 border border-white/5 backdrop-blur-sm rounded-2xl">
              <Droplets className="w-8 h-8 text-primary" />
              <span className="font-bold">Tintas</span>
            </div>
            <div className="flex flex-col items-center gap-3 p-6 bg-black/45 border border-white/5 backdrop-blur-sm rounded-2xl">
              <Palette className="w-8 h-8 text-primary" />
              <span className="font-bold">Diseños</span>
            </div>
          </div>
        </div>
      </section>

      {/* Session Prep Guidelines */}
      <PrepSection />

      {/* Booking Form Section */}
      <BookingForm
        onSubmitBooking={handleAddBooking}
        selectedStyleFromGallery={selectedStyle}
      />

      {/* Contact Section */}
      <ContactSection />

      {/* Footer */}
      <Footer
        onOpenAftercare={() => setModalState({ isOpen: true, tab: 'aftercare' })}
        onOpenPolicy={() => setModalState({ isOpen: true, tab: 'policy' })}
        onOpenAdmin={() => setIsAdminOpen(true)}
      />

      {/* Modals & Overlays */}
      <AftercareModal
        isOpen={modalState.isOpen}
        tab={modalState.tab}
        onClose={() => setModalState({ isOpen: false, tab: 'aftercare' })}
      />

      <AdminDashboard
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        bookings={bookings}
        onUpdateStatus={handleUpdateStatus}
        onDeleteBooking={handleDeleteBooking}
      />

      {/* Floating WhatsApp contact */}
      <WhatsAppButton />
    </div>
  );
}
