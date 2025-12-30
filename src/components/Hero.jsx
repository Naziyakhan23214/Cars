import { useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp, Menu, Search, ArrowRight, X } from 'lucide-react';
import gsap from 'gsap';
import './Hero.css';

// Import your images
import carImage1 from '../assets/images/car1.png';
import carImage2 from '../assets/images/car2.png';
import carImage3 from '../assets/images/car3.png';
import carImage4 from '../assets/images/car4.png';
import carImage5 from '../assets/images/car5.png';

const carData = [
  {
    id: 1,
    model: 'Porsche 911 993',
    variant: 'Carrera RS Clubsport',
    year: 1995,
    mileage: '6,686',
    horsepower: 300,
    price: '$407,000',
    location: 'San Diego, CA',
    image: carImage1,
    bgColor: 'linear-gradient(135deg, #FFD700 0%, #FFA500 50%, #FF8C00 100%)'
  },
  {
    id: 2,
    model: ' Lamborghini Huracán ',
    variant: 'Spyder Martini',
    year: 2015,
    mileage: '1,744',
    horsepower: 887,
    price: '$1,495,000',
    location: 'Las Vegas, NV',
    image: carImage2,
    bgColor: 'linear-gradient(135deg, #00B4DB 0%, #0083B0 50%, #005F8C 100%)'
  },
  {
    id: 3,
    model: 'Ferrari 488',
    variant: 'Exclusive Series',
    year: 2018,
    mileage: '2,340',
    horsepower: 607,
    price: '$350,000',
    location: 'Miami, FL',
    image: carImage3,
    bgColor: 'linear-gradient(135deg, #FF6B6B 0%, #EE5A6F 50%, #C92A2A 100%)'
  },
  {
    id: 4,
    model: 'Audi R8 ',
    variant: 'Weissach Package',
    year: 2019,
    mileage: '1,250',
    horsepower: 520,
    price: '$285,000',
    location: 'New York, NY',
    image: carImage4,
    bgColor: 'linear-gradient(135deg, #FFFFFF 0%, #9E9E9E 50%, #212121 100%)'
  },
  {
    id: 5,
    model: 'McLaren 720S',
    variant: 'Targa 4S Heritage',
    year: 2021,
    mileage: '890',
    horsepower: 443,
    price: '$195,000',
    location: 'Los Angeles, CA',
    image: carImage5,
    bgColor: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
  }
];

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showDetails, setShowDetails] = useState(false);
  const [selectedFinancing, setSelectedFinancing] = useState('cash');
  
  const heroRef = useRef(null);
  const leftPanelRef = useRef(null);
  const rightPanelRef = useRef(null);
  const imageRef = useRef(null);
  const contentRef = useRef(null);
  const statsRef = useRef(null);
  const priceRef = useRef(null);
  const detailsPanelRef = useRef(null);

  const currentCar = carData[currentIndex];

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      
      tl.from(leftPanelRef.current, {
        x: '-100%',
        duration: 1.2,
        ease: 'power3.out'
      });

      tl.from(rightPanelRef.current, {
        x: '100%',
        duration: 1.2,
        ease: 'power3.out'
      }, '-=0.9');

      tl.from([contentRef.current, statsRef.current, priceRef.current], {
        opacity: 0,
        y: 30,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power2.out'
      }, '-=0.6');
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const animateTransition = (newIndex, direction) => {
    const tl = gsap.timeline();
    const slideDistance = direction === 'next' ? '-100%' : '100%';
    const slideInDistance = direction === 'next' ? '100%' : '-100%';

    tl.to(leftPanelRef.current, {
      x: slideDistance,
      duration: 0.8,
      ease: 'power2.inOut'
    });

    tl.to(rightPanelRef.current, {
      x: slideDistance,
      duration: 0.8,
      ease: 'power2.inOut'
    }, '-=0.7');

    tl.call(() => {
      setCurrentIndex(newIndex);
      gsap.set([leftPanelRef.current, rightPanelRef.current], {
        x: slideInDistance
      });
    });

    tl.to(heroRef.current, {
      background: carData[newIndex].bgColor,
      duration: 0.6,
      ease: 'power2.inOut'
    }, '-=0.3');

    tl.to(leftPanelRef.current, {
      x: '0%',
      duration: 0.8,
      ease: 'power2.out'
    });

    tl.to(rightPanelRef.current, {
      x: '0%',
      duration: 0.8,
      ease: 'power2.out'
    }, '-=0.7');

    tl.from([contentRef.current, statsRef.current, priceRef.current], {
      opacity: 0,
      y: 20,
      duration: 0.6,
      stagger: 0.1,
      ease: 'power2.out'
    }, '-=0.5');
  };

  const handleNext = () => {
    const newIndex = (currentIndex + 1) % carData.length;
    animateTransition(newIndex, 'next');
  };

  const handlePrev = () => {
    const newIndex = (currentIndex - 1 + carData.length) % carData.length;
    animateTransition(newIndex, 'prev');
  };

  const handleShowDetails = () => {
    setShowDetails(true);
    const tl = gsap.timeline();
    
    // Slide up the details panel
    tl.to(detailsPanelRef.current, {
      y: 0,
      duration: 1,
      ease: 'power3.out'
    });

    // Fade in and slide up content
    tl.from('.detail-header', {
      opacity: 0,
      y: 30,
      duration: 0.6,
      ease: 'power2.out'
    }, '-=0.5');

    tl.from('.detail-image', {
      opacity: 0,
      scale: 0.8,
      duration: 0.8,
      ease: 'back.out(1.5)'
    }, '-=0.4');

    tl.from('.detail-options', {
      opacity: 0,
      x: 30,
      duration: 0.6,
      ease: 'power2.out'
    }, '-=0.4');
  };

  const handleCloseDetails = () => {
    const tl = gsap.timeline();
    
    tl.to(detailsPanelRef.current, {
      y: '100%',
      duration: 0.8,
      ease: 'power3.in',
      onComplete: () => setShowDetails(false)
    });
  };

  return (
    <div 
      ref={heroRef}
      className="hero-container-slide"
      style={{ background: currentCar.bgColor }}
    >
      {/* Header */}
      <header className="header">
        <div className="header-left">
          <button className="icon-button">
            <Menu className="icon" />
          </button>
          <h1 className="logo">collectcar.</h1>
        </div>
        <div className="header-right">
          <button className="lang-button">
            ENG
            <ChevronDown className="icon-small" />
          </button>
          <button className="icon-button">
            <Search className="icon" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="main-container">
        <div className="slide-container">
          {/* Left Panel - Image */}
          <div ref={leftPanelRef} className="left-panel">
            <div className="thumbnail-wrapper">
              <img 
                src={currentCar.image} 
                alt="thumbnail" 
                className="thumbnail"
              />
            </div>

            <div ref={imageRef} className="main-image-wrapper-slide">
              <img 
                src={currentCar.image} 
                alt={currentCar.model}
                className="main-image-slide"
              />

              <div className="bg-text">
                RIDE<br/>INTO<br/>THE<br/>JUNGLE
              </div>
            </div>

            <div className="nav-controls-slide">
              <button onClick={handlePrev} className="nav-button">
                <ChevronUp className="icon" style={{ transform: 'rotate(-90deg)' }} />
              </button>
              <div className="nav-indicator">
                {String(currentIndex + 1).padStart(2, '0')}
              </div>
              <button onClick={handleNext} className="nav-button">
                <ChevronDown className="icon" style={{ transform: 'rotate(-90deg)' }} />
              </button>
            </div>
          </div>

          {/* Right Panel - Content */}
          <div ref={rightPanelRef} className="right-panel">
            <div ref={contentRef} className="content-wrapper">
              <h2 className="model-title-slide">
                {currentCar.model}
              </h2>
              <p className="variant-subtitle-slide">
                {currentCar.variant}
              </p>
            </div>

            <div ref={priceRef} className="price-section">
              <div className="price">
                {currentCar.price}
              </div>
              <div className="location">
                {currentCar.location}
              </div>
            </div>

            <div ref={statsRef} className="stats-grid">
              <div className="stat-item">
                <div className="stat-value">{currentCar.year}</div>
                <div className="stat-label">Year</div>
              </div>
              <div className="stat-item">
                <div className="stat-value">{currentCar.mileage}</div>
                <div className="stat-label">Mileage</div>
              </div>
              <div className="stat-item">
                <div className="stat-value">{currentCar.horsepower}</div>
                <div className="stat-label">Horsepower</div>
              </div>
            </div>

            <button className="cta-button" onClick={handleShowDetails}>
              FULL DETAILS
              <ArrowRight className="icon arrow-icon" />
            </button>
          </div>
        </div>
      </div>

      {/* Top Navigation */}
      <div className="top-nav">
        <button className="top-nav-link">COLLECTION 2025</button>
        <button className="top-nav-link">MY ACCOUNT</button>
        <button className="top-nav-link">CONTACT</button>
      </div>

      {/* Details Panel */}
      {showDetails && (
        <div ref={detailsPanelRef} className="details-panel">
          <button className="close-button" onClick={handleCloseDetails}>
            <X className="icon" />
          </button>

          <div className="details-content">
            <div className="detail-header">
              <span className="detail-category">EXOTIC VEHICLE</span>
              <h2 className="detail-title">{currentCar.model}</h2>
            </div>

            <div className="details-main">
              <div className="detail-left">
                <div className="detail-image">
                  <img src={currentCar.image} alt={currentCar.model} />
                </div>
                <div className="detail-gallery-label">GALLERY</div>
              </div>

              <div className="detail-right detail-options">
                <div className="detail-price-box">
                  <div className="detail-price">{currentCar.price}</div>
                </div>

                <div className="financing-options">
                  <label className="option-label">FINANCING OPTIONS</label>
                  <div className="financing-buttons">
                    <button 
                      className={`financing-btn ${selectedFinancing === 'cash' ? 'active' : ''}`}
                      onClick={() => setSelectedFinancing('cash')}
                    >
                      <div className="financing-title">CASH PURCHASE</div>
                      <div className="financing-subtitle">Full payment</div>
                    </button>
                    <button 
                      className={`financing-btn ${selectedFinancing === 'financing' ? 'active' : ''}`}
                      onClick={() => setSelectedFinancing('financing')}
                    >
                      <div className="financing-title">FINANCING</div>
                      <div className="financing-subtitle">From $4,500/mo</div>
                    </button>
                    <button 
                      className={`financing-btn ${selectedFinancing === 'lease' ? 'active' : ''}`}
                      onClick={() => setSelectedFinancing('lease')}
                    >
                      <div className="financing-title">LEASE</div>
                      <div className="financing-subtitle">From $3,200/mo</div>
                    </button>
                  </div>
                </div>

                <div className="warranty-selector">
                  <label className="option-label">WARRANTY & PROTECTION</label>
                  <div className="warranty-options">
                    <label className="warranty-option">
                      <input type="checkbox" />
                      <div className="warranty-details">
                        <div className="warranty-name">Extended Warranty</div>
                        <div className="warranty-price">+$12,000</div>
                      </div>
                    </label>
                    <label className="warranty-option">
                      <input type="checkbox" />
                      <div className="warranty-details">
                        <div className="warranty-name">Paint Protection</div>
                        <div className="warranty-price">+$3,500</div>
                      </div>
                    </label>
                  </div>
                </div>

                <button className="schedule-btn">
                  SCHEDULE TEST DRIVE
                </button>

                <button className="reserve-btn">
                  MAKE AN OFFER
                </button>

                <div className="detail-specs">
                  <h3 className="specs-title">VEHICLE SPECIFICATIONS</h3>
                  <div className="spec-item">
                    <span className="spec-label">Year</span>
                    <span className="spec-value">{currentCar.year}</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Mileage</span>
                    <span className="spec-value">{currentCar.mileage} miles</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Horsepower</span>
                    <span className="spec-value">{currentCar.horsepower} HP</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Location</span>
                    <span className="spec-value">{currentCar.location}</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Transmission</span>
                    <span className="spec-value">6-Speed Manual</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Drivetrain</span>
                    <span className="spec-value">Rear-Wheel Drive</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Exterior Color</span>
                    <span className="spec-value">Guards Red</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Interior</span>
                    <span className="spec-value">Black Leather</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}