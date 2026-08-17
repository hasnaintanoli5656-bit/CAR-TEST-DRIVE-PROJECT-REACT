import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import CarCard from './components/CarCard';
import RoadmapSection from './components/RoadmapSection';
import StatsOverview from './components/StatsOverview';
import Footer from './components/Footer';

const initialCars = [
  { 
    id: 1, 
    name: 'AURA Apex One', 
    category: 'Electric Hypercar', 
    price: '$2,400,000', 
    hp: 1914, 
    topSpeed: 412, 
    acceleration: 1.85, 
    image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=800&q=80' 
  },
  { 
    id: 2, 
    name: 'AURA Chiron Sport', 
    category: 'Quad-Turbo W16', 
    price: '$3,800,000', 
    hp: 1800, 
    topSpeed: 445, 
    acceleration: 2.0, 
    image: 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=800&q=80' 
  },
  { 
    id: 3, 
    name: 'AURA Phantom GT', 
    category: 'Luxury Grand Tourer', 
    price: '$1,950,000', 
    hp: 1200, 
    topSpeed: 360, 
    acceleration: 2.4, 
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=800&q=80' 
  },
  { 
    id: 4, 
    name: 'AURA Vision Coupe', 
    category: 'Concept EV', 
    price: '$3,100,000', 
    hp: 1600, 
    topSpeed: 380, 
    acceleration: 2.1, 
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80' 
  },
  { 
    id: 5, 
    name: 'AURA Stealth Edition', 
    category: 'Track Special', 
    price: '$2,900,000', 
    hp: 1750, 
    topSpeed: 400, 
    acceleration: 1.9, 
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80' 
  },
  { 
    id: 6, 
    name: 'AURA Roadster SV', 
    category: 'Open-Top Hypercar', 
    price: '$3,500,000', 
    hp: 1500, 
    topSpeed: 375, 
    acceleration: 2.2, 
    image: 'https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?auto=format&fit=crop&w=800&q=80' 
  }
];

const initialPhases = [
  { id: 'p1', step: 'PHASE 01', title: 'Aerodynamic Testing', description: 'Wind tunnel validation and carbon fiber chassis stress test.', isCompleted: true },
  { id: 'p2', step: 'PHASE 02', title: 'Powertrain Calibration', description: 'Dual-motor 800V architecture and battery thermal optimization.', isCompleted: true },
  { id: 'p3', step: 'PHASE 03', title: 'Track Benchmarking', description: 'Nürburgring lap time validation and high-speed stability testing.', isCompleted: false },
  { id: 'p4', step: 'PHASE 04', title: 'VIP Deliveries', description: 'Handcrafted interior assembly and bespoke client handover.', isCompleted: false }
];

export default function App() {
  const [cars] = useState(initialCars);
  const [phases, setPhases] = useState(initialPhases);
  const [searchTerm, setSearchTerm] = useState('');
  const [bookedCarIds, setBookedCarIds] = useState([1]);
  const [isVipMember, setIsVipMember] = useState(false);
  const [renderCount, setRenderCount] = useState(1);

  const filteredCars = cars.filter(car => 
    car.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    car.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleBooking = (id) => {
    setBookedCarIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const togglePhase = (id) => {
    setPhases(prev => prev.map(p => p.id === id ? { ...p, isCompleted: !p.isCompleted } : p));
  };

  return (
    <div className="app-wrapper">
      <Navbar 
        testDriveCount={bookedCarIds.length} 
        isVipMember={isVipMember} 
        toggleVipStatus={() => setIsVipMember(!isVipMember)} 
      />

      <HeroBanner 
        searchTerm={searchTerm} 
        setSearchTerm={setSearchTerm} 
        availableCarsCount={cars.length} 
      />

      <main className="container" style={{ paddingBottom: '60px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '30px' }}>
          <h2 style={{ color: '#fff', fontSize: '1.4rem' }}>Featured Hypercars</h2>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Showing {filteredCars.length} models</span>
        </div>

        <div className="cars-grid">
          {filteredCars.map((car) => (
            <CarCard 
              key={car.id}
              {...car}
              isBooked={bookedCarIds.includes(car.id)}
              onToggleBooking={() => toggleBooking(car.id)}
            />
          ))}
        </div>

        <RoadmapSection phases={phases} onTogglePhase={togglePhase} />

        <StatsOverview 
          totalCars={cars.length}
          bookedCount={bookedCarIds.length}
          renderCount={renderCount}
          triggerRender={() => setRenderCount(renderCount + 1)}
        />
      </main>

      <Footer />
    </div>
  );
}