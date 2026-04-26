import React, { useState, useEffect, useRef } from 'react';
import { Search, Heart, Star, ChevronLeft, ChevronRight, ArrowRight, ArrowDown, MapPin, Menu, X, Instagram, Twitter, Linkedin, Github, Check } from 'lucide-react';

// --- Custom Hooks & Helpers ---

// Scroll Reveal Hook for smooth entry animations
const useScrollReveal = (options = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const currentRef = ref.current;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(currentRef);
      }
    }, options);

    if (currentRef) observer.observe(currentRef);
    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, [options]);

  return [ref, isVisible];
};

// 3D Tilt Card Component - Fixed Hitbox Issue
const TiltCard = ({ children, className = "" }) => {
  const cardRef = useRef(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const rotateY = ((mouseX / width) - 0.5) * 20; // Max 10 deg rotation
    const rotateX = ((mouseY / height) - 0.5) * -20;

    setRotation({ x: rotateX, y: rotateY });
  };

  const handleMouseEnter = () => setIsHovered(true);
  
  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotation({ x: 0, y: 0 });
  };

  // Disable tilt on touch devices for better mobile experience
  const isTouchDevice = typeof window !== 'undefined' && ('ontouchstart' in window || navigator.maxTouchPoints > 0);

  return (
    <div
      ref={cardRef}
      onMouseMove={isTouchDevice ? null : handleMouseMove}
      onMouseEnter={isTouchDevice ? null : handleMouseEnter}
      onMouseLeave={isTouchDevice ? null : handleMouseLeave}
      className={`relative ${className}`}
      style={{ perspective: "1000px" }}
    >
      <div
        className="w-full h-full transition-transform duration-400 ease-out"
        style={{
          transform: isHovered && !isTouchDevice
            ? `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) scale3d(1.02, 1.02, 1.02)` 
            : 'rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
        }}
      >
        {children}
      </div>
    </div>
  );
};

// Scroll Reveal Component Wrapper
const Reveal = ({ children, direction = "up", delay = 0, className = "" }) => {
  const [ref, isVisible] = useScrollReveal();
  
  const getTransform = () => {
    switch(direction) {
      case "up": return "translateY(40px)";
      case "down": return "translateY(-40px)";
      case "left": return "translateX(-40px)";
      case "right": return "translateX(40px)";
      default: return "translateY(0)";
    }
  };

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${className}`}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translate(0)" : getTransform(),
        transitionDelay: `${delay}ms`
      }}
    >
      {children}
    </div>
  );
};

// --- Mock Data ---

const MOCK_PROPERTIES = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=60&fm=webp",
    rating: "4.8",
    title: "South Bombay, MH",
    specs: "4 BHK Luxury Apartment, 3,200 sq ft, Sea-facing with panoramic views",
    price: "₹12.5 Cr",
    category: "Buy", location: "Mumbai, MH", propertyType: "4 BHK / Villa", priceValue: 12.5,
    categoryTag: "Luxury Apartments", isTopSeller: true
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=60&fm=webp",
    rating: "4.9",
    title: "Koramangala, KA",
    specs: "5 BHK Independent Villa, 4,500 sq ft, Contemporary style with private pool",
    price: "₹8.5 Cr",
    category: "Buy", location: "Bangalore, KA", propertyType: "4 BHK+", priceValue: 8.5,
    categoryTag: "Villas", isTopSeller: true
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=800&q=60&fm=webp",
    rating: "4.7",
    title: "Vasant Vihar, DL",
    specs: "4 BHK Builder Floor, 3,800 sq ft, Modern design with terrace garden",
    price: "₹15.0 Cr",
    category: "Buy", location: "Delhi, NCR", propertyType: "4 BHK / Villa", priceValue: 15.0,
    categoryTag: "Luxury Apartments", isTopSeller: false
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=800&q=60&fm=webp",
    rating: "4.9",
    title: "Assagao, GA",
    specs: "3 BHK Heritage Villa, 2,800 sq ft, Portuguese-inspired luxury with courtyard",
    price: "₹6.5 Cr",
    category: "Buy", location: "Goa, GA", propertyType: "3 BHK", priceValue: 6.5,
    categoryTag: "Villas", isTopSeller: false
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=60&fm=webp",
    rating: "4.6",
    title: "Bandra West, MH",
    specs: "2 BHK Premium Apartment, 1,200 sq ft, City Views",
    price: "₹4.2 Cr",
    category: "Buy", location: "Mumbai, MH", propertyType: "2 BHK", priceValue: 4.2,
    categoryTag: "Luxury Apartments", isTopSeller: false
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=60&fm=webp",
    rating: "4.9",
    title: "Kalyani Nagar, MH",
    specs: "Penthouse Suite, 5,500 sq ft, Private Elevator & Terrace",
    price: "₹18.5 Cr",
    category: "Buy", location: "Pune, MH", propertyType: "Penthouse", priceValue: 18.5,
    categoryTag: "Penthouses", isTopSeller: true
  },
  {
    id: 7,
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=60&fm=webp",
    rating: "4.5",
    title: "BKC, MH",
    specs: "Premium Commercial Office Space, 8,000 sq ft",
    price: "₹3.5 L/mo",
    category: "Commercial", location: "Mumbai, MH", propertyType: "Commercial", priceValue: 0.035,
    categoryTag: "Commercial", isTopSeller: false
  },
  {
    id: 8,
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=60&fm=webp",
    rating: "4.8",
    title: "Golf Course Road, DL",
    specs: "4 BHK Luxury Condo, 4,200 sq ft, Golf Course View",
    price: "₹1.8 L/mo",
    category: "Rent", location: "Delhi, NCR", propertyType: "4 BHK / Villa", priceValue: 0.018,
    categoryTag: "Luxury Apartments", isTopSeller: false
  },
  {
    id: 9,
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=800&q=60&fm=webp",
    rating: "4.7",
    title: "Indiranagar, KA",
    specs: "Premium Plot, 8,000 sq ft, Corner Property in Prime Locality",
    price: "₹22.0 Cr",
    category: "Buy", location: "Bangalore, KA", propertyType: "Plot", priceValue: 22.0,
    categoryTag: "Plots", isTopSeller: true
  },
  {
    id: 10,
    image: "https://images.unsplash.com/photo-1605283176568-9b41fde3672e?auto=format&fit=crop&w=800&q=60&fm=webp",
    rating: "4.9",
    title: "Anjuna, GA",
    specs: "5 BHK Ultra Luxury Villa, 6,000 sq ft, Infinity Pool",
    price: "₹28.5 Cr",
    category: "Buy", location: "Goa, GA", propertyType: "4 BHK+", priceValue: 28.5,
    categoryTag: "Villas", isTopSeller: false
  },
  {
    id: 11,
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=60&fm=webp",
    rating: "4.8",
    title: "Connaught Place, DL",
    specs: "Grade A Office Space, 12,000 sq ft, Fully Furnished",
    price: "₹5.2 L/mo",
    category: "Commercial", location: "Delhi, NCR", propertyType: "Commercial", priceValue: 0.052,
    categoryTag: "Commercial", isTopSeller: true
  },
  {
    id: 12,
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=60&fm=webp",
    rating: "4.6",
    title: "Alibaug, MH",
    specs: "Sea-facing Plot, 15,000 sq ft, Approved for Villa Construction",
    price: "₹18.0 Cr",
    category: "Buy", location: "Mumbai, MH", propertyType: "Plot", priceValue: 18.0,
    categoryTag: "Plots", isTopSeller: false
  },
  {
    id: 13,
    image: "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=800&q=60&fm=webp",
    rating: "4.9",
    title: "Worli Sea Face, MH",
    specs: "Triplex Penthouse, 8,500 sq ft, 360° Ocean Views & Private Pool",
    price: "₹45.0 Cr",
    category: "Buy", location: "Mumbai, MH", propertyType: "Penthouse", priceValue: 45.0,
    categoryTag: "Penthouses", isTopSeller: true
  }
];

const MOCK_STATS = [
  { value: "1500+", label: "Projects Delivered" },
  { value: "950+", label: "Happy Families" },
  { value: "235+", label: "Ready to Move" },
  { value: "₹500Cr+", label: "Assets Managed" }
];

const TESTIMONIALS = [
  {
    id: 1,
    text: "At our company, client satisfaction is our top priority, and their feedback truly speaks volumes. Find out why countless individuals trust us with their real estate requirements, whether it's discovering their dream homes or making savvy investments. Read on to learn what our clients have to share about their experience with us.",
    name: "Vikram Singhania",
    date: "25 Mar, 2026",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
  },
  {
    id: 2,
    text: "Finding a premium villa in Goa seemed like a daunting task until we met the team. Their attention to detail, local market knowledge, and absolute transparency made our luxury home purchase seamless from start to finish.",
    name: "Priya Desai",
    date: "12 Feb, 2026",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
  },
  {
    id: 3,
    text: "Their portfolio of commercial spaces in BKC is unmatched. We were looking for a grade-A office space that reflected our brand's ethos, and they delivered beyond our expectations within record time.",
    name: "Rahul Mehta",
    date: "08 Jan, 2026",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
  },
  {
    id: 4,
    text: "From property selection to legal paperwork, the entire process was handled with utmost professionalism. I highly recommend them to any NRI looking to invest in premium South Bombay real estate.",
    name: "Ananya Sharma",
    date: "14 Nov, 2025",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
  }
];

// --- Main Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      // Offset for fixed navbar
      const y = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${mobileMenuOpen ? 'py-4 sm:py-6 bg-transparent' : (isScrolled ? 'py-3 sm:py-4 bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-white/5 shadow-2xl' : 'py-4 sm:py-6 bg-transparent')}`}>
        <div className="max-w-7xl mx-auto px-5 md:px-12 flex justify-between items-center">
          
          <div className="flex items-center space-x-3 hidden md:flex">
            <button onClick={() => scrollToSection('hero-section')} className="px-6 py-2.5 rounded-full bg-white text-black font-medium text-sm hover:bg-gray-200 transition-colors">Home</button>
            <button onClick={() => scrollToSection('about-section')} className="px-6 py-2.5 rounded-full bg-white/5 backdrop-blur-md text-white border border-white/10 font-medium text-sm hover:bg-white/10 transition-colors">About Us</button>
          </div>

          <div className={`text-white tracking-widest font-black z-50 cursor-pointer whitespace-nowrap transition-all duration-500 ${isScrolled && !mobileMenuOpen ? 'text-lg sm:text-xl md:text-xl' : 'text-lg sm:text-xl md:text-2xl'}`} onClick={() => scrollToSection('hero-section')}>
            YOUR COMPANY NAME
          </div>

          <div className="flex items-center space-x-3 hidden md:flex">
            <button onClick={() => scrollToSection('top-picks')} className="px-6 py-2.5 rounded-full bg-white/5 backdrop-blur-md text-white border border-white/10 font-medium text-sm hover:bg-white/10 transition-colors">Collection</button>
            <button onClick={() => scrollToSection('footer-section')} className="px-6 py-2.5 rounded-full bg-white/5 backdrop-blur-md text-white border border-white/10 font-medium text-sm hover:bg-white/10 transition-colors">Let's Talk</button>
          </div>

          <button 
            className="md:hidden text-white z-50 p-2 -mr-2 transition-transform hover:scale-105"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </nav>

      {/* Premium Full-Screen Menu Overlay */}
      <div className={`fixed inset-0 bg-[#0a0a0a] z-40 flex flex-col justify-center px-6 sm:px-8 md:px-16 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${mobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
        
        {/* Menu Links */}
        <div className="flex flex-col space-y-6 mt-8 sm:mt-12">
          {[
            { name: 'Home', id: 'hero-section' },
            { name: 'About Us', id: 'about-section' },
            { name: 'Collection', id: 'top-picks' },
            { name: 'Let\'s Talk', id: 'footer-section' }
          ].map((item, idx) => (
            <div 
              key={idx} 
              className={`overflow-hidden transition-all duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${mobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
              style={{ transitionDelay: `${mobileMenuOpen ? idx * 100 + 100 : 0}ms` }}
            >
              <button 
                onClick={() => scrollToSection(item.id)} 
                className="text-white text-4xl sm:text-5xl md:text-7xl font-black tracking-tight uppercase flex items-center group text-left w-full touch-manipulation"
              >
                <span className="text-white/20 group-hover:text-white transition-colors duration-500">{item.name}</span>
                <span className="ml-3 sm:ml-6 opacity-0 -translate-x-4 sm:-translate-x-8 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] text-white">
                  <ArrowRight className="w-8 h-8 sm:w-12 sm:h-12" />
                </span>
              </button>
            </div>
          ))}
        </div>

        {/* Menu Footer (Socials & Contact) */}
        <div 
          className={`absolute bottom-8 left-6 right-6 sm:left-8 sm:right-8 md:left-16 md:right-16 flex flex-col sm:flex-row justify-between items-start sm:items-end border-t border-white/10 pt-6 transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${mobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
          style={{ transitionDelay: `${mobileMenuOpen ? 500 : 0}ms` }}
        >
          <div className="mb-6 sm:mb-0">
            <p className="text-white/30 text-xs tracking-widest uppercase mb-2">Get in touch</p>
            <p className="text-white text-sm sm:text-base hover:text-gray-300 cursor-pointer transition-colors">hello@yourcompany.com</p>
            <p className="text-white text-sm sm:text-base hover:text-gray-300 cursor-pointer transition-colors">+91 98765 43210</p>
          </div>
          <div className="flex space-x-3 sm:space-x-6">
            {[Instagram, Twitter, Linkedin].map((Icon, idx) => (
              <a key={idx} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:bg-white hover:text-black hover:border-white transition-all duration-300 touch-manipulation">
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

const Hero = ({ onSearch }) => {
  const [filters, setFilters] = useState({
    category: "All Categories",
    location: "All Locations",
    propertyType: "All Types",
    budget: "All Budgets"
  });
  
  const [activeDropdown, setActiveDropdown] = useState(null);
  const filterContainerRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (filterContainerRef.current && !filterContainerRef.current.contains(event.target)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filterOptions = {
    category: ["All Categories", "Buy", "Rent", "Lease", "Commercial"],
    location: ["All Locations", "Mumbai, MH", "Delhi, NCR", "Bangalore, KA", "Goa, GA", "Pune, MH"],
    propertyType: ["All Types", "1 BHK", "2 BHK", "3 BHK", "4 BHK / Villa", "4 BHK+", "Penthouse", "Plot", "Commercial"],
    budget: ["All Budgets", "Under ₹5 Cr", "₹5 Cr - ₹15 Cr", "₹15 Cr - ₹25 Cr", "₹25 Cr+"]
  };

  const filterFields = [
    { key: "category", label: "Category" },
    { key: "location", label: "Location" },
    { key: "propertyType", label: "Property Type" },
    { key: "budget", label: "Budget" }
  ];

  const handleSearchClick = (e) => {
    e.preventDefault();
    onSearch(filters);
    setActiveDropdown(null);
    
    // Smooth scroll to Top Picks
    const topPicksSection = document.getElementById('top-picks');
    if (topPicksSection) {
      const y = topPicksSection.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div id="hero-section" className="relative min-h-screen flex flex-col justify-center pt-28 pb-12 md:pb-24 px-5 md:px-12 transition-[margin] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
      style={{ marginBottom: activeDropdown ? '220px' : '0px' }}
    >
      {/* Background Image with Parallax setup and Expanding Dark Canvas */}
      <div 
        className="absolute inset-x-0 top-0 z-0 overflow-hidden bg-[#0a0a0a] transition-[bottom] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{ bottom: activeDropdown ? '-220px' : '0px' }}
      >
        <img 
          src="https://images.unsplash.com/photo-1605283176568-9b41fde3672e?auto=format&fit=crop&w=1920&q=70&fm=webp" 
          alt="Luxury Real Estate" 
          className="w-full h-full object-cover origin-center transform scale-105"
          loading="eager"
          fetchpriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/90 via-[#0a0a0a]/40 to-[#0a0a0a]"></div>
      </div>

      <div className="relative z-30 max-w-7xl mx-auto w-full mt-10">
        <Reveal direction="up" delay={300}>
          <div className="flex items-center space-x-3 sm:space-x-4 mb-4 sm:mb-6">
            <div className="h-[1px] w-6 sm:w-8 md:w-12 bg-white/60"></div>
            <p className="text-white/70 text-[10px] sm:text-xs md:text-sm tracking-[0.3em] uppercase font-medium">Exclusive Collection</p>
          </div>
        </Reveal>
        
        <Reveal direction="up" delay={400}>
          <h1 className="text-[2.8rem] leading-[1.05] sm:text-6xl md:text-7xl lg:text-[6rem] font-black text-white uppercase tracking-tight max-w-5xl mb-8 sm:mb-12 drop-shadow-xl">
            Discover Premium <br className="hidden sm:block"/> Real Estate
          </h1>
        </Reveal>

        <Reveal direction="up" delay={500}>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end w-full mb-12 sm:mb-16 md:mb-24 space-y-6 md:space-y-0">
            <div className="text-white/90 uppercase tracking-widest text-[10px] sm:text-xs font-semibold flex items-center space-x-2 sm:space-x-3">
              <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
              <span>Collaborate With Top Agents</span>
            </div>
            <p className="text-gray-300 max-w-md text-xs sm:text-sm md:text-base text-left md:text-right font-light leading-relaxed border-l-2 md:border-l-0 md:border-r-2 border-white/20 pl-4 md:pl-0 md:pr-4">
              Elevate your lifestyle with our curated luxury residences. <br className="hidden md:block" /> Experience unmatched comfort and sophistication.
            </p>
          </div>
        </Reveal>

        {/* Search Filter Bar */}
        <Reveal direction="up" delay={600} className="relative z-50">
          <div 
            ref={filterContainerRef}
            className="w-full bg-[#111]/60 backdrop-blur-2xl border border-white/10 rounded-[1.5rem] sm:rounded-[2rem] p-2 sm:p-3 flex flex-col md:flex-row items-center gap-2 sm:gap-3 shadow-[0_20px_40px_rgba(0,0,0,0.5)] relative transition-all duration-300 hover:bg-[#111]/80"
          >
            <div className="flex-1 w-full grid grid-cols-2 md:grid-cols-4 gap-2">
              {filterFields.map((item) => (
                <div 
                  key={item.key} 
                  className="relative bg-white/5 rounded-xl p-3 sm:p-4 border border-white/5 hover:bg-white/10 transition-all duration-300 cursor-pointer group touch-manipulation"
                  onClick={() => setActiveDropdown(activeDropdown === item.key ? null : item.key)}
                >
                  <p className="text-gray-400 text-[9px] sm:text-[10px] mb-1 sm:mb-1.5 uppercase tracking-widest transition-colors group-hover:text-white/70">{item.label}</p>
                  <div className="flex justify-between items-center text-white text-xs sm:text-sm md:text-base">
                    <span className="font-medium tracking-wide truncate pr-1 sm:pr-2">{filters[item.key]}</span>
                    <ArrowDown 
                      size={14} 
                      className={`text-gray-400 group-hover:text-white transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] shrink-0 ${activeDropdown === item.key ? 'rotate-180' : ''}`} 
                    />
                  </div>
                  
                  {/* Premium Dropdown Menu */}
                  {activeDropdown === item.key && (
                    <div className="absolute top-[calc(100%+0.5rem)] left-0 w-[calc(200%+0.5rem)] sm:w-full min-w-[180px] sm:min-w-[220px] max-h-[250px] overflow-y-auto bg-[#111]/95 backdrop-blur-3xl border border-white/10 rounded-xl sm:rounded-2xl z-[100] shadow-[0_30px_60px_rgba(0,0,0,0.8)] py-1 sm:py-2 transform-gpu origin-top animate-in fade-in slide-in-from-top-2 duration-300 hide-scrollbar">
                      {filterOptions[item.key].map((option, idx) => (
                        <div 
                          key={idx}
                          className={`px-4 sm:px-5 py-3 sm:py-3.5 text-xs sm:text-sm cursor-pointer transition-all duration-200 touch-manipulation ${filters[item.key] === option ? 'bg-white/15 text-white font-medium' : 'text-gray-400 hover:bg-white/10 hover:text-white hover:pl-6'}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            setFilters({...filters, [item.key]: option});
                            setActiveDropdown(null);
                          }}
                        >
                          {option}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
            
            <button 
              onClick={handleSearchClick}
              className="w-full md:w-[76px] h-[52px] sm:h-[60px] md:h-[76px] bg-white text-black rounded-xl sm:rounded-2xl flex items-center justify-center transition-all duration-300 shrink-0 shadow-lg group z-10 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:scale-[1.02] touch-manipulation"
            >
              <Search className="group-hover:scale-110 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" size={20} />
            </button>
          </div>
        </Reveal>
      </div>
    </div>
  );
};

const StoryAndStats = () => {
  return (
    <div id="about-section" className="bg-white py-16 sm:py-24 md:py-32 px-5 md:px-12 rounded-t-[2rem] sm:rounded-t-[3rem] -mt-8 relative z-20 shadow-[0_-20px_40px_rgba(0,0,0,0.2)]">
      <div className="max-w-7xl mx-auto">
        
        {/* Story Section */}
        <div className="flex flex-col lg:flex-row gap-8 sm:gap-16 items-center mb-16 sm:mb-24 md:mb-32">
          <Reveal direction="right" className="lg:w-1/2 w-full">
            <div className="relative rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden group bg-gray-100">
              <img 
                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=60&fm=webp" 
                alt="Modern Home" 
                className="w-full h-[260px] sm:h-[400px] md:h-[450px] object-cover transition-transform duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500"></div>
            </div>
          </Reveal>
          
          <Reveal direction="left" className="lg:w-1/2 w-full flex flex-col justify-center">
            <div className="inline-block px-4 py-1.5 bg-gray-100 rounded-full text-[10px] font-bold text-gray-800 uppercase tracking-widest mb-4 sm:mb-6 w-max">
              About Us
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-[#0a0a0a] uppercase tracking-tight mb-4 sm:mb-8 leading-none">The Pinnacle<br/>Of Real Estate</h2>
            <div className="space-y-4 sm:space-y-6 text-gray-500 leading-relaxed text-sm sm:text-base">
              <p>
                At <span className="font-bold text-black">Your Company Name</span>, our goal is to transform the real estate experience. Our team of experts merges industry expertise with bespoke, white-glove service to meet your requirements precisely.
              </p>
              <p>
                Whether you are purchasing, selling, or renting, our team is devoted to fulfilling your lifestyle needs. We curate a varied portfolio of properties in top-notch areas, simplifying the search for your ideal home or investment prospect.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Stats Section */}
        <div className="flex flex-col-reverse lg:flex-row gap-10 sm:gap-16 items-center">
          <div className="lg:w-1/2 w-full grid grid-cols-2 gap-y-8 sm:gap-y-16 gap-x-6 sm:gap-x-8">
            {MOCK_STATS.map((stat, idx) => (
              <Reveal key={idx} direction="up" delay={idx * 100}>
                <div className="relative pl-5 sm:pl-6 before:content-[''] before:absolute before:left-0 before:top-1 sm:before:top-2 before:bottom-1 sm:before:bottom-2 before:w-[2px] before:bg-black/10 hover:before:bg-black before:transition-colors duration-300">
                  <h3 className="text-3xl sm:text-4xl md:text-5xl font-black text-black mb-1 sm:mb-2">{stat.value}</h3>
                  <p className="text-gray-500 text-[10px] sm:text-xs md:text-sm font-medium uppercase tracking-wider">{stat.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
          
          <Reveal direction="left" className="lg:w-1/2 w-full h-full">
             <div className="relative rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden h-[200px] sm:h-[350px] md:h-[400px] w-full group bg-gray-100">
              <img 
                src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=60&fm=webp" 
                alt="Luxury Exterior" 
                className="w-full h-full object-cover transition-transform duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>

      </div>
    </div>
  );
};

const TopPicks = ({ appliedFilters, onClearFilters, onPropertyClick, favorites, toggleFavorite }) => {
  const categories = ["Top Sellers", "Luxury Apartments", "Villas", "Commercial", "Plots", "Penthouses"];
  const [activeCategoryTab, setActiveCategoryTab] = useState("Top Sellers");
  
  let filteredProperties = MOCK_PROPERTIES;

  if (appliedFilters) {
    filteredProperties = filteredProperties.filter(p => {
      const matchCategory = appliedFilters.category === "All Categories" || p.category === appliedFilters.category;
      const matchLocation = appliedFilters.location === "All Locations" || p.location === appliedFilters.location;
      const matchType = appliedFilters.propertyType === "All Types" || p.propertyType === appliedFilters.propertyType;
      
      let matchBudget = true;
      if (appliedFilters.budget !== "All Budgets") {
        if (appliedFilters.budget === "Under ₹5 Cr") matchBudget = p.priceValue < 5;
        else if (appliedFilters.budget === "₹5 Cr - ₹15 Cr") matchBudget = p.priceValue >= 5 && p.priceValue <= 15;
        else if (appliedFilters.budget === "₹15 Cr - ₹25 Cr") matchBudget = p.priceValue > 15 && p.priceValue <= 25;
        else if (appliedFilters.budget === "₹25 Cr+") matchBudget = p.priceValue > 25;
      }

      return matchCategory && matchLocation && matchType && matchBudget;
    });
  } else {
    if (activeCategoryTab === "Top Sellers") {
      filteredProperties = filteredProperties.filter(p => p.isTopSeller);
    } else {
      filteredProperties = filteredProperties.filter(p => p.categoryTag === activeCategoryTab);
    }
  }

  const displayProperties = filteredProperties.slice(0, 8);

  return (
    <div id="top-picks" className="relative z-30 bg-[#f7f7f7] py-16 sm:py-24 md:py-32 px-5 md:px-12 scroll-mt-20 border-t border-gray-200">
      <div className="max-w-7xl mx-auto">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 sm:mb-12 space-y-5 md:space-y-0">
          <Reveal direction="up" className="w-full md:w-auto">
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-black uppercase tracking-tight">
              {appliedFilters ? "Search Results" : "Top Picks"}
            </h2>
            {appliedFilters && (
              <p className="text-gray-500 mt-1 sm:mt-2 text-sm sm:text-base">Showing properties matching your refined criteria.</p>
            )}
          </Reveal>
          
          {!appliedFilters ? (
            <Reveal direction="up" delay={100} className="w-full md:w-auto overflow-x-auto hide-scrollbar pb-2 md:pb-0 -mx-5 px-5 md:mx-0 md:px-0">
              <div className="flex space-x-2 sm:space-x-3 w-max py-3 px-2 md:px-0">
                {categories.map((cat, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setActiveCategoryTab(cat)}
                    className={`px-4 py-2 sm:px-6 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-300 touch-manipulation ${activeCategoryTab === cat ? 'bg-black text-white shadow-md' : 'bg-white text-gray-500 border border-gray-200 hover:border-gray-400 hover:text-black'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </Reveal>
          ) : (
            <Reveal direction="up" delay={100}>
              <button 
                onClick={onClearFilters}
                className="px-5 py-2 sm:px-6 sm:py-2.5 rounded-full bg-white text-black border border-gray-200 font-bold text-xs sm:text-sm hover:border-black transition-all shadow-sm flex items-center space-x-2 group cursor-pointer touch-manipulation"
              >
                <X size={14} className="group-hover:rotate-90 transition-transform" />
                <span>Clear Filters</span>
              </button>
            </Reveal>
          )}
        </div>

        {/* Display Logic */}
        {displayProperties.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6" key={activeCategoryTab + (appliedFilters ? 'search' : 'tab')}>
            {displayProperties.map((prop, idx) => (
              <Reveal key={prop.id} direction="up" delay={(idx % 4) * 100}>
                <TiltCard className="h-[280px] sm:h-[400px] md:h-[450px]">
                  <div 
                    className="w-full h-full rounded-[1.25rem] sm:rounded-[2rem] overflow-hidden relative group cursor-pointer shadow-md hover:shadow-2xl transition-shadow duration-500 bg-white touch-manipulation"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      onPropertyClick(prop);
                    }}
                  >
                    <img 
                      src={prop.image} 
                      alt={prop.title} 
                      className="w-full h-full object-cover transition-transform duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-500 pointer-events-none"></div>
                    
                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 right-3 sm:top-4 sm:left-4 sm:right-4 flex justify-between z-20 pointer-events-none">
                      <div className="bg-white/90 backdrop-blur-md rounded-full px-2.5 py-1 sm:px-3 sm:py-1.5 flex items-center space-x-1 sm:space-x-1.5 shadow-sm pointer-events-auto">
                        <Star size={10} className="text-black fill-black sm:w-3 sm:h-3" />
                        <span className="text-black text-[9px] sm:text-[10px] md:text-xs font-bold">{prop.rating}</span>
                      </div>
                      <button 
                        onClick={(e) => toggleFavorite(prop.id, e)}
                        className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full backdrop-blur-md flex items-center justify-center transition-all duration-300 pointer-events-auto hover:scale-110 shadow-sm touch-manipulation ${favorites.has(prop.id) ? 'bg-white' : 'bg-black/20 hover:bg-white'}`}
                      >
                        <Heart size={12} className={`sm:w-3.5 sm:h-3.5 ${favorites.has(prop.id) ? "text-red-500 fill-red-500" : "text-white hover:text-black"}`} />
                      </button>
                    </div>

                    {/* Bottom Info Gradient */}
                    <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 md:p-6 pt-24 sm:pt-32 bg-gradient-to-t from-black/95 via-black/60 to-transparent flex justify-between items-end gap-2 sm:gap-3 transition-all duration-500 pointer-events-none">
                      <div className="text-white max-w-[60%] sm:max-w-[65%] transform group-hover:-translate-y-1 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
                        <h4 className="text-base sm:text-lg md:text-xl font-bold mb-0.5 sm:mb-1 truncate">{prop.title}</h4>
                        <p className="text-[9px] sm:text-[10px] md:text-xs text-gray-300 line-clamp-2 leading-relaxed opacity-90 group-hover:opacity-100 transition-opacity">{prop.specs}</p>
                      </div>
                      <div className="bg-white text-black rounded-full px-3 py-1.5 sm:px-4 sm:py-2 font-bold text-xs sm:text-sm whitespace-nowrap shrink-0 min-w-max flex items-center justify-center shadow-md transform group-hover:-translate-y-1 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
                        {prop.price}
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal direction="up">
            <div className="w-full py-16 sm:py-32 flex flex-col items-center justify-center bg-white rounded-[1.25rem] sm:rounded-[2rem] border border-gray-100 text-center px-5 shadow-sm">
              <Search size={40} className="text-gray-200 mb-4 sm:mb-6 sm:w-12 sm:h-12" />
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-black mb-1 sm:mb-2">No properties found</h3>
              <p className="text-gray-500 text-xs sm:text-sm md:text-base max-w-md">We couldn't find any listings that match your exact criteria. Try adjusting your location, budget, or property type.</p>
              <button 
                onClick={onClearFilters}
                className="mt-6 sm:mt-8 px-6 py-2.5 sm:px-8 sm:py-3.5 rounded-full bg-black text-white text-xs sm:text-sm md:text-base font-bold hover:bg-gray-800 transition-colors shadow-md cursor-pointer touch-manipulation"
              >
                Reset Search
              </button>
            </div>
          </Reveal>
        )}

      </div>
    </div>
  );
};

const Strategies = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-[#0a0a0a] text-white py-16 sm:py-24 md:py-36 px-5 md:px-12 relative overflow-hidden rounded-[2rem] md:rounded-[3rem] mx-4 md:mx-12 my-12 md:my-24 shadow-2xl">
      
      {/* Background massive text */}
      <div className="absolute top-1/2 -translate-y-1/2 left-0 -translate-x-[10%] text-[8rem] sm:text-[14rem] md:text-[22rem] font-black text-white/[0.02] rotate-[-90deg] whitespace-nowrap pointer-events-none select-none tracking-tighter hidden sm:block mix-blend-overlay">
        DREAM HOME
      </div>

      <div className="max-w-7xl mx-auto relative z-10 flex flex-col lg:flex-row items-center gap-10 md:gap-20">
        <Reveal direction="right" className="lg:w-1/2 w-full text-center lg:text-left">
          <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-tight mb-4 sm:mb-8 leading-[1.1]">
            Refined Real Estate <br className="hidden lg:block"/> Strategies
          </h2>
        </Reveal>
        
        <div className="lg:w-1/2 w-full space-y-6 sm:space-y-12">
          <Reveal direction="left" delay={100}>
            <div className="inline-block px-3 py-1 sm:px-4 sm:py-1.5 bg-white/10 rounded-full text-[9px] sm:text-[10px] font-bold text-white uppercase tracking-widest mb-4 sm:mb-6 w-max border border-white/20">
              Expert Advice
            </div>
            <h3 className="text-xl sm:text-3xl md:text-4xl font-light mb-3 sm:mb-6 text-gray-200">Outstanding Home Renovation Services</h3>
            <p className="text-gray-400 text-xs sm:text-base md:text-lg leading-relaxed mb-5 sm:mb-8 font-light">
              Discover why our clients rave about the outstanding service and unwavering commitment we provide throughout every real estate experience. Learn how we've transformed their living spaces and enriched their lives.
            </p>
            <button onClick={() => scrollToSection('footer-section')} className="px-5 py-2.5 sm:px-8 sm:py-4 rounded-full border border-white/30 text-white hover:bg-white hover:text-black transition-all duration-500 flex items-center space-x-2 sm:space-x-3 mx-auto lg:mx-0 text-xs sm:text-base font-bold group cursor-pointer touch-manipulation">
              <span>Explore Further</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform sm:w-4 sm:h-4" />
            </button>
          </Reveal>
          
          <Reveal direction="up" delay={200}>
            <div className="rounded-[1.25rem] sm:rounded-[2rem] overflow-hidden h-[200px] sm:h-[300px] md:h-[350px] relative group cursor-pointer shadow-[0_20px_40px_rgba(0,0,0,0.5)] bg-white/5 border border-white/10">
               <img 
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=60&fm=webp" 
                alt="Modern Architecture" 
                className="w-full h-full object-cover transition-transform duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-500"></div>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
};

const PortfolioGallery = () => {
  return (
    <div className="bg-[#f7f7f7] py-12 sm:py-24 md:py-32 px-5 md:px-12 border-t border-gray-200">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center mb-10 sm:mb-20 text-center">
          <Reveal direction="up">
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-black uppercase tracking-tight mb-2 sm:mb-4">Portfolio Gallery</h2>
            <p className="text-gray-500 max-w-2xl text-xs sm:text-base md:text-lg">A curated selection of our finest architectural marvels and luxury living spaces.</p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          <Reveal direction="up" delay={100} className="md:col-span-2 md:row-span-2">
            <TiltCard className="w-full h-[280px] sm:h-[400px] md:h-full md:min-h-[450px]">
              <div className="w-full h-full rounded-[1.25rem] sm:rounded-[2rem] overflow-hidden group cursor-pointer bg-white shadow-md hover:shadow-xl transition-shadow duration-500 relative touch-manipulation">
                <img src="https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1600&q=60&fm=webp" alt="Gallery 1" className="w-full h-full object-cover transition-transform duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105" loading="lazy" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 px-5 py-2.5 sm:px-6 sm:py-3 bg-white/90 backdrop-blur-md text-black font-bold rounded-full text-xs sm:text-sm shadow-xl flex items-center space-x-2">
                    <span>View Project</span>
                    <ArrowRight size={14} className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  </div>
                </div>
              </div>
            </TiltCard>
          </Reveal>
          
          <Reveal direction="left" delay={200}>
            <TiltCard className="w-full h-[240px] sm:h-[300px]">
              <div className="w-full h-full rounded-[1.25rem] sm:rounded-[2rem] overflow-hidden group cursor-pointer bg-white shadow-md hover:shadow-xl transition-shadow duration-500 relative touch-manipulation">
                <img src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=60&fm=webp" alt="Gallery 2" className="w-full h-full object-cover transition-transform duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105" loading="lazy" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 px-4 py-2 sm:px-5 sm:py-2.5 bg-white/90 backdrop-blur-md text-black font-bold rounded-full text-[10px] sm:text-xs shadow-xl flex items-center space-x-1.5 sm:space-x-2">
                    <span>View Project</span>
                    <ArrowRight size={12} className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                  </div>
                </div>
              </div>
            </TiltCard>
          </Reveal>
          
          <Reveal direction="left" delay={300}>
            <TiltCard className="w-full h-[240px] sm:h-[300px]">
              <div className="w-full h-full rounded-[1.25rem] sm:rounded-[2rem] overflow-hidden group cursor-pointer bg-white shadow-md hover:shadow-xl transition-shadow duration-500 relative touch-manipulation">
                <img src="https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=800&q=60&fm=webp" alt="Gallery 3" className="w-full h-full object-cover transition-transform duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105" loading="lazy" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 px-4 py-2 sm:px-5 sm:py-2.5 bg-white/90 backdrop-blur-md text-black font-bold rounded-full text-[10px] sm:text-xs shadow-xl flex items-center space-x-1.5 sm:space-x-2">
                    <span>View Project</span>
                    <ArrowRight size={12} className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                  </div>
                </div>
              </div>
            </TiltCard>
          </Reveal>
        </div>
      </div>
    </div>
  );
};

const TestimonialsAndFooter = () => {
  const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const nextTestimonial = () => {
    setCurrentTestimonialIndex((prevIndex) => (prevIndex + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonialIndex((prevIndex) => (prevIndex - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const currentReview = TESTIMONIALS[currentTestimonialIndex];

  return (
    <div id="footer-section" className="bg-white">
      {/* Testimonial Section */}
      <div className="max-w-7xl mx-auto px-5 md:px-12 py-12 sm:py-24 md:py-32 flex flex-col md:flex-row items-center gap-8 md:gap-16">
        <Reveal direction="right" className="w-full md:w-1/2">
          <div className="rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden h-[220px] sm:h-[350px] md:h-[400px] bg-gray-100">
             <img 
              src="https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=60&fm=webp" 
              alt="Beautiful property" 
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </Reveal>
        
        <Reveal direction="left" className="w-full md:w-1/2">
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-black uppercase tracking-tight mb-4 sm:mb-8 text-center md:text-left">Valuable Feedback That Speaks Volumes</h2>
          
          <div className="min-h-[120px] sm:min-h-[160px]">
            <p key={currentReview.id} className="text-gray-600 text-xs sm:text-base md:text-lg leading-relaxed mb-6 sm:mb-8 italic animate-in fade-in slide-in-from-right-4 duration-500 text-center md:text-left">
              "{currentReview.text}"
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center justify-between gap-5 sm:gap-0">
            <div className="flex items-center space-x-3 sm:space-x-4">
              <img 
                key={currentReview.image} 
                src={currentReview.image} 
                alt={currentReview.name} 
                className="w-10 h-10 sm:w-14 sm:h-14 rounded-full object-cover animate-in fade-in zoom-in duration-300 shadow-sm" 
              />
              <div key={currentReview.name} className="animate-in fade-in slide-in-from-bottom-2 duration-300 text-center sm:text-left">
                <h4 className="font-bold text-black text-sm sm:text-lg">{currentReview.name}</h4>
                <p className="text-gray-500 text-[10px] sm:text-sm">{currentReview.date}</p>
              </div>
            </div>
            <div className="flex space-x-2">
              <button onClick={prevTestimonial} className="w-8 h-8 sm:w-12 sm:h-12 rounded-full border border-gray-300 flex items-center justify-center hover:bg-black hover:text-white transition-colors cursor-pointer touch-manipulation">
                <ChevronLeft size={16} className="sm:w-5 sm:h-5" />
              </button>
              <button onClick={nextTestimonial} className="w-8 h-8 sm:w-12 sm:h-12 rounded-full bg-black text-white flex items-center justify-center hover:bg-gray-800 transition-colors shadow-md cursor-pointer touch-manipulation">
                <ChevronRight size={16} className="sm:w-5 sm:h-5" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Footer */}
      <footer className="bg-[#0a0a0a] rounded-t-[2rem] sm:rounded-t-[3rem] px-5 md:px-12 py-12 sm:py-16 md:py-24 text-white relative overflow-hidden shadow-[0_-20px_50px_rgba(0,0,0,0.5)]">
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col mb-8 sm:mb-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 w-full">
            <div className="space-y-4 sm:space-y-6">
              <h4 className="text-sm sm:text-lg font-semibold tracking-widest uppercase text-gray-400">Contact Us</h4>
              <div className="space-y-3 sm:space-y-4 text-xs sm:text-base">
                <p className="text-white hover:text-gray-300 transition-colors duration-300">hello@yourcompany.com</p>
                <p className="text-white hover:text-gray-300 transition-colors duration-300">+91 98765 43210</p>
                <div className="pt-3 sm:pt-4 space-y-2 mt-3 sm:mt-4 border-t border-white/10">
                  <div className="flex items-start space-x-2 sm:space-x-3 text-gray-400">
                    <MapPin size={14} className="shrink-0 mt-0.5 sm:mt-1 sm:w-4 sm:h-4" />
                    <p className="text-[10px] sm:text-sm font-light">Level 4, Maker Maxity, BKC<br/>Bandra East, Mumbai 400051</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-4 sm:space-y-6">
              <h4 className="text-sm sm:text-lg font-semibold tracking-widest uppercase text-gray-400">Explore</h4>
              <div className="space-y-3 sm:space-y-4 text-xs sm:text-base">
                <button onClick={() => scrollToSection('about-section')} className="block text-gray-400 hover:text-white transition-all duration-300 hover:translate-x-1 group relative">
                  About Us
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full"></span>
                </button>
                <button onClick={() => scrollToSection('top-picks')} className="block text-gray-400 hover:text-white transition-all duration-300 hover:translate-x-1 group relative">
                  Our Services
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full"></span>
                </button>
                <button onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })} className="block text-gray-400 hover:text-white transition-all duration-300 hover:translate-x-1 group relative">
                  Join Our Team
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full"></span>
                </button>
                <button onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })} className="block text-gray-400 hover:text-white transition-all duration-300 hover:translate-x-1 group relative">
                  Privacy Policy
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full"></span>
                </button>
              </div>
            </div>

            <div className="sm:col-span-2 lg:col-span-1 space-y-4 sm:space-y-6 mt-2 sm:mt-0">
              <h4 className="text-sm sm:text-lg font-semibold tracking-widest uppercase text-gray-400">Newsletter</h4>
              <form onSubmit={handleSubscribe} className="relative">
                <div className={`flex bg-white/5 border rounded-full p-1 sm:p-2 max-w-md transition-colors duration-300 ${isSubscribed ? 'border-green-500/50 bg-green-500/10' : 'border-white/10 focus-within:border-white/40'}`}>
                  <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={isSubscribed ? "Thank you for subscribing!" : "Your email address..."} 
                    required
                    disabled={isSubscribed}
                    className={`bg-transparent border-none outline-none text-white px-3 sm:px-4 text-xs sm:text-base w-full placeholder-gray-500 disabled:opacity-70 transition-all font-light ${isSubscribed ? 'text-green-400 font-medium' : ''}`}
                  />
                  <button 
                    type="submit"
                    disabled={isSubscribed}
                    className={`w-7 h-7 sm:w-10 sm:h-10 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 cursor-pointer touch-manipulation ${isSubscribed ? 'bg-green-500 text-white' : 'bg-white text-black hover:scale-105'}`}
                  >
                    {isSubscribed ? <Check size={14} className="sm:w-4 sm:h-4" /> : <ArrowRight size={14} className="sm:w-4 sm:h-4" />}
                  </button>
                </div>
              </form>
              
              <div className="flex space-x-2 sm:space-x-4 pt-3 sm:pt-6">
                {[
                  { icon: Instagram, href: "#" },
                  { icon: Twitter, href: "#" },
                  { icon: Linkedin, href: "#" },
                  { icon: Github, href: "#" }
                ].map((social, idx) => (
                  <a 
                    key={idx} 
                    href={social.href}
                    className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-white hover:text-black hover:-translate-y-1 transition-all duration-300 border border-white/10 hover:shadow-[0_0_15px_rgba(255,255,255,0.3)] touch-manipulation"
                  >
                    <social.icon size={14} className="sm:w-[18px] sm:h-[18px]" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Big Footer Logo - Fixed for Mobile & Desktop */}
        <div className="max-w-7xl mx-auto pt-5 sm:pt-8 flex flex-col relative z-10 overflow-hidden border-t border-white/10 mt-5 sm:mt-8">
          <div className="w-full flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-6">
            <h1 className="text-[11vw] sm:text-5xl md:text-6xl lg:text-[7rem] font-black tracking-tighter text-white/10 uppercase leading-none text-center md:text-left w-full whitespace-normal md:whitespace-nowrap break-words overflow-hidden text-ellipsis">
              YOUR COMPANY NAME
            </h1>
            <div className="text-gray-500 text-[9px] sm:text-xs md:text-sm px-2 py-1 relative z-20 text-center md:text-right w-full md:w-auto md:shrink-0 font-light">
              © 2026 Your Company Name | Designed for Demo
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

// --- Property Detail Modal ---
const PropertyModal = ({ property, onClose, favorites, toggleFavorite }) => {
  if (!property) return null;

  // Close on escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const isFav = favorites.has(property.id);

  // Directly use the image from the array to leverage browser cache instantly
  const instantImage = property.image;

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 md:p-12 backdrop-blur-xl bg-black/80 animate-in fade-in duration-300 touch-manipulation"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      }}
    >
      <div 
        className="bg-white rounded-[1.5rem] md:rounded-[3rem] w-full max-w-6xl max-h-[95vh] sm:max-h-[90vh] overflow-y-auto lg:overflow-hidden shadow-2xl relative flex flex-col lg:flex-row animate-in zoom-in-95 duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hide-scrollbar"
        onClick={(e) => e.stopPropagation()} // Stop bubbling so clicking the card content doesn't close it
      >
        {/* Close Button */}
        <button 
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onClose();
          }}
          className="absolute top-3 right-3 sm:top-4 sm:right-4 lg:top-6 lg:right-6 z-20 w-10 h-10 sm:w-12 sm:h-12 bg-white/50 backdrop-blur-md border border-gray-200 rounded-full flex items-center justify-center hover:bg-black hover:text-white hover:border-black transition-colors shadow-lg cursor-pointer touch-manipulation"
        >
          <X size={18} className="sm:w-5 sm:h-5" />
        </button>

        {/* Left Image Section */}
        <div className="w-full lg:w-1/2 h-[220px] sm:h-[350px] lg:h-auto min-h-[220px] lg:min-h-[400px] relative overflow-hidden bg-gray-100 shrink-0">
          <img src={instantImage} alt={property.title} className="w-full h-full object-cover animate-in fade-in slide-in-from-left-8 duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" />
          <div className="absolute top-4 left-4 sm:top-6 sm:left-6 z-10 bg-white/20 backdrop-blur-md rounded-full px-3 sm:px-4 py-1 sm:py-1.5 flex items-center space-x-1 border border-white/30 animate-in fade-in duration-700 delay-300">
            <Star size={12} className="text-white fill-white sm:w-4 sm:h-4" />
            <span className="text-white text-[10px] sm:text-sm font-semibold">{property.rating}</span>
          </div>
          <div className="absolute bottom-0 inset-x-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent pointer-events-none"></div>
        </div>

        {/* Right Content Section */}
        <div className="w-full lg:w-1/2 p-5 sm:p-8 lg:p-14 flex flex-col bg-white lg:overflow-y-auto hide-scrollbar">
          <div className="flex justify-between items-start mb-2 sm:mb-3 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100 fill-mode-both">
            <div className="inline-block px-3 py-1 sm:px-4 sm:py-1.5 bg-gray-100 rounded-full text-[9px] sm:text-xs font-bold text-gray-700 uppercase tracking-wider mb-1 sm:mb-2">
              {property.categoryTag || property.propertyType}
            </div>
          </div>
          
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-black mb-1 sm:mb-3 tracking-tight animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200 fill-mode-both">{property.title}</h2>
          
          <div className="flex items-center text-gray-500 mb-5 sm:mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-300 fill-mode-both">
            <MapPin size={14} className="mr-1.5 sm:w-[18px] sm:h-[18px]" />
            <span className="text-xs sm:text-base">{property.location}</span>
          </div>

          <div className="text-2xl sm:text-4xl font-bold text-black mb-5 sm:mb-8 pb-5 sm:pb-8 border-b border-gray-100 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-400 fill-mode-both">
            {property.price}
            <span className="text-xs sm:text-base font-normal text-gray-400 ml-1.5 sm:ml-2">{property.category === 'Rent' || property.category === 'Commercial' ? '/ month' : ''}</span>
          </div>

          <div className="mb-6 sm:mb-10 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-500 fill-mode-both">
            <h4 className="text-base sm:text-xl font-bold text-black mb-2 sm:mb-4">Property Overview</h4>
            <p className="text-gray-600 text-xs sm:text-base leading-relaxed mb-3 sm:mb-6 font-light">
              Experience the pinnacle of luxury living in this exquisite {property.propertyType.toLowerCase()} located in the highly sought-after neighborhood of {property.title}. Featuring modern architecture, premium finishes, and unparalleled amenities designed for maximum comfort and style.
            </p>
            <div className="text-[10px] sm:text-sm font-medium text-black bg-gray-50 p-3 sm:p-5 rounded-[1rem] sm:rounded-2xl border border-gray-100 flex items-center">
              <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-green-500 shrink-0 mr-2 sm:mr-3"></span>
              {property.specs}
            </div>
          </div>

          <div className="mb-6 sm:mb-10 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-700 fill-mode-both">
            <h4 className="text-base sm:text-xl font-bold text-black mb-2 sm:mb-4">Premium Amenities</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 sm:gap-y-4 gap-x-2">
              {['Smart Home Automation', '24/7 Concierge Services', 'Premium Fixtures', 'Reserved Parking', 'Exclusive Clubhouse', 'High-speed Elevators'].map((amenity, idx) => (
                <div key={idx} className="flex items-center space-x-2 sm:space-x-3 text-[10px] sm:text-sm font-medium text-gray-700">
                  <div className="w-4 h-4 sm:w-6 sm:h-6 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                    <Check size={10} className="text-green-600 sm:w-3.5 sm:h-3.5" />
                  </div>
                  <span>{amenity}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Call to Action Buttons */}
          <div className="mt-auto pt-4 sm:pt-6 flex gap-2 sm:gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-1000 fill-mode-both">
            <button className="flex-1 bg-black text-white rounded-full py-3 sm:py-4 text-sm sm:text-lg font-bold hover:bg-gray-800 transition-colors shadow-[0_10px_30px_rgba(0,0,0,0.2)] hover:shadow-[0_15px_40px_rgba(0,0,0,0.3)] transform hover:-translate-y-0.5 duration-200 cursor-pointer touch-manipulation">
              Contact Agent
            </button>
            <button 
              onClick={(e) => toggleFavorite(property.id, e)}
              className={`w-11 h-11 sm:w-16 sm:h-16 rounded-full border-2 flex items-center justify-center shrink-0 transition-all duration-200 shadow-sm cursor-pointer touch-manipulation ${isFav ? 'border-red-500 bg-red-50' : 'border-gray-200 hover:border-black'}`}
              title={isFav ? "Remove from Favorites" : "Add to Favorites"}
            >
              <Heart size={16} className={`sm:w-6 sm:h-6 ${isFav ? "text-red-500 fill-red-500" : "text-black"}`} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- App Root ---

export default function App() {
  const [appliedFilters, setAppliedFilters] = useState(null);
  const [favorites, setFavorites] = useState(new Set());
  const [selectedProperty, setSelectedProperty] = useState(null);

  // Prevent scrolling when modal is open
  useEffect(() => {
    if (selectedProperty) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedProperty]);

  const handleSearch = (filters) => {
    setAppliedFilters(filters);
  };

  const handleClearFilters = () => {
    setAppliedFilters(null);
  };

  const toggleFavorite = (id, e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    const newFavs = new Set(favorites);
    if (newFavs.has(id)) {
      newFavs.delete(id);
    } else {
      newFavs.add(id);
    }
    setFavorites(newFavs);
  };

  return (
    <div className="font-sans antialiased text-gray-900 bg-[#0a0a0a] selection:bg-black selection:text-white overflow-x-hidden relative">
      {/* Global Style for hiding scrollbar visually but keeping functionality and custom animation keyframes */}
      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        @keyframes slowZoom {
          0% { transform: scale(1.05); }
          100% { transform: scale(1.15); }
        }
      `}</style>
      
      {/* Subtle Premium Grain Overlay */}
      <div 
        className="fixed inset-0 z-[9998] pointer-events-none opacity-[0.03] mix-blend-overlay" 
        style={{backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")'}}
      ></div>

      <div className="transition-opacity duration-1000 opacity-100 relative z-10">
        <Navbar />
        <Hero onSearch={handleSearch} />
        <StoryAndStats />
        
        <TopPicks 
          appliedFilters={appliedFilters} 
          onClearFilters={handleClearFilters} 
          onPropertyClick={setSelectedProperty}
          favorites={favorites}
          toggleFavorite={toggleFavorite}
        />
        
        <Strategies />
        <PortfolioGallery />
        <TestimonialsAndFooter />
        
        {/* Detail Overlay */}
        <PropertyModal 
          property={selectedProperty} 
          onClose={() => setSelectedProperty(null)}
          favorites={favorites}
          toggleFavorite={toggleFavorite}
        />
      </div>
    </div>
  );
}