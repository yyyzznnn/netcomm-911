'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './page.module.css';

interface Service {
  id: string;
  icon: string;
  title: string;
  description: string;
  features: string[];
  buttonText: string;
}

const services: Service[] = [
  {
    id: 'rental',
    icon: '🖥️',
    title: 'RENTALS',
    description: 'High-quality equipment rental solutions for temporary projects, events, and business continuity needs.',
    features: ['Latest Technology Equipment', 'Flexible Rental Terms', '24/7 Technical Support', 'Quick Deployment'],
    buttonText: 'Get Quote'
  },
  {
    id: 'events',
    icon: '🎪',
    title: 'IT SUPPORT',
    description: 'Complete IT support for conferences, exhibitions, and corporate events with seamless technology integration.',
    features: ['Event Network Setup', 'Live Streaming Solutions', 'On-site Technical Team', 'Equipment Management'],
    buttonText: 'Plan Event'
  },
  {
    id: 'infrastructure',
    icon: '🏗️',
    title: 'IT INFRA',
    description: 'Robust IT infrastructure solutions designed to scale with your business and ensure optimal performance.',
    features: ['Network Architecture', 'Server Solutions', 'Cloud Integration', 'Security Implementation'],
    buttonText: 'Get Started'
  },
  {
    id: 'elv',
    icon: '⚡',
    title: 'ELV SOLUTIONS',
    description: 'Extra Low Voltage systems including CCTV, access control, fire alarms, and building automation solutions.',
    features: ['CCTV Surveillance', 'Access Control Systems', 'Fire Safety Solutions', 'Building Automation'],
    buttonText: 'Explore ELV'
  },
  {
    id: 'amc',
    icon: '🔧',
    title: 'AMC',
    description: 'Annual Maintenance Contracts ensuring your systems run smoothly with proactive support and regular updates.',
    features: ['Preventive Maintenance', '24/7 Support Helpdesk', 'Regular Health Checks', 'Priority Response'],
    buttonText: 'Get AMC'
  },
];

const ServiceCard = ({ service, isExpanded, onCardClick }: { 
  service: Service; 
  isExpanded: boolean;
  onCardClick: () => void;
}) => {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation(); // Prevent card click when button is clicked
    alert(`Exploring ${service.title.toUpperCase()} service. This would typically navigate to the detailed service page.`);
  };

  // Dynamically generate the background image URL for each service
  const backgroundImageUrl = `/images/${service.id}-bg.jpg`;  // Path based on service.id

  return (
    <div 
      className={`${styles['service-card']} ${styles[`service-${service.id}`]} ${isExpanded ? styles['expanded'] : ''}`}
      onClick={onCardClick}
    >
      {/* Set background image dynamically */}
      <div 
        className={styles['card-background']} 
        style={{ backgroundImage: `url(${backgroundImageUrl})` }} 
      ></div>
      
      <div className={styles['card-overlay']}>
        <div>
          <h3 className={styles['card-title']}>{service.title.replace(/ /g, ' ')}</h3>
        </div>
        <div className={styles['card-content']}>
          <p className={styles['card-description']}>{service.description}</p>
          <ul className={styles['card-features']}>
            {service.features.map((feature, index) => (
              <li key={index}>{feature}</li>
            ))}
          </ul>
          <button className={styles['card-button']} onClick={handleClick}>
            {service.buttonText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default function ServicesPage() {
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef(0);

  const handleCardClick = (serviceId: string) => {
    // Toggle expansion: if clicked card is already expanded, collapse it; otherwise expand it
    setExpandedCardId(expandedCardId === serviceId ? null : serviceId);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (carouselRef.current) {
        const currentIndex = services.findIndex(service => service.id === expandedCardId);
        
        if (e.key === 'ArrowLeft' && currentIndex > 0) {
          setExpandedCardId(services[currentIndex - 1].id);
        } else if (e.key === 'ArrowRight' && currentIndex < services.length - 1) {
          setExpandedCardId(services[currentIndex + 1].id);
        } else if (e.key === 'Escape') {
          setExpandedCardId(null);
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [expandedCardId]);

  useEffect(() => {
    const createParticles = () => {
      const particlesContainer = document.getElementById('particles');
      if (!particlesContainer) return;
      const particleCount = 30;
      for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = styles.particle;
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.animationDelay = `${Math.random() * 20}s`;
        particle.style.animationDuration = `${(20 + Math.random() * 10)}s`;
        particlesContainer.appendChild(particle);
      }
    };
    createParticles();
  }, []);

  return (
    <div className={styles.container}>
      <div className={styles['floating-particles']} id="particles"></div>
      <header className={styles.header}>
        <div className={styles['header-text']}>
          <span className={styles.dot}></span> Trusted enterprise since 2007
        </div>
        <h1>Welcome to NetCom</h1>
      </header>
      <main className={`${styles['services-carousel']} ${expandedCardId ? styles['has-expanded'] : ''}`} ref={carouselRef}>
        {services.map((service, index) => (
          <ServiceCard 
            key={service.id} 
            service={service} 
            isExpanded={expandedCardId === service.id}
            onCardClick={() => handleCardClick(service.id)}
          />
        ))}
      </main>
    </div>
  );
}