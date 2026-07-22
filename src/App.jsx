import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import BlogPage from './pages/BlogPage';
import ContactPage from './pages/ContactPage';
import BookingModal from './components/BookingModal';
import VideoCallModal from './components/VideoCallModal';
import WhatsAppWidget from './components/WhatsAppWidget';
import { doctorsData } from './data/doctorsData';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingAnimal, setBookingAnimal] = useState('Cow');
  const [selectedDoctorForBooking, setSelectedDoctorForBooking] = useState(null);

  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [videoDoctor, setVideoDoctor] = useState(doctorsData[0]);

  // Scroll to top on page navigation
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activePage]);

  const handleOpenBooking = (animalCategory = 'Cow', doctor = null) => {
    setBookingAnimal(animalCategory || 'Cow');
    setSelectedDoctorForBooking(doctor);
    setBookingModalOpen(true);
  };

  const handleSimulateVideoCall = (doctor = null) => {
    setVideoDoctor(doctor || doctorsData[0]);
    setVideoModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-emerald-500 selection:text-white">
      
      {/* Navigation Header */}
      <Navbar 
        activePage={activePage} 
        setActivePage={setActivePage} 
        onOpenBooking={() => handleOpenBooking('Cow')} 
      />

      {/* Main Page Body */}
      <main className="flex-grow">
        {activePage === 'home' && (
          <HomePage 
            setActivePage={setActivePage} 
            onOpenBooking={handleOpenBooking} 
            onSimulateVideoCall={handleSimulateVideoCall} 
          />
        )}

        {activePage === 'about' && (
          <AboutPage 
            setActivePage={setActivePage} 
            onOpenBooking={handleOpenBooking} 
          />
        )}

        {activePage === 'services' && (
          <ServicesPage 
            setActivePage={setActivePage} 
            onOpenBooking={handleOpenBooking} 
          />
        )}

        {activePage === 'blog' && (
          <BlogPage />
        )}

        {activePage === 'contact' && (
          <ContactPage 
            onOpenBooking={handleOpenBooking} 
          />
        )}
      </main>

      {/* Global Footer */}
      <Footer 
        setActivePage={setActivePage} 
        onOpenBooking={() => handleOpenBooking('Cow')} 
      />

      {/* Booking Appointment Modal */}
      <BookingModal 
        isOpen={bookingModalOpen} 
        onClose={() => setBookingModalOpen(false)} 
        initialAnimal={bookingAnimal} 
        initialDoctor={selectedDoctorForBooking} 
      />

      {/* Live Video Consultation Simulation Modal */}
      <VideoCallModal 
        isOpen={videoModalOpen} 
        onClose={() => setVideoModalOpen(false)} 
        doctor={videoDoctor} 
      />

      {/* Floating WhatsApp Action Widget */}
      <WhatsAppWidget />

    </div>
  );
}
