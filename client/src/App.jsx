import { useEffect, useState } from "react";
import SnanDates from "./SnanDates.jsx";
import FoodSection from "./FoodSection.jsx";
import {
  ArrowRight,
  ArrowLeft,
  MapPin,
  Hotel,
  Compass,
  Utensils,
  Heart,
  ShieldCheck,
  Menu,
  X,
  Clock,
  ExternalLink,
  Waves,
} from "lucide-react";
import "./App.css";
import { HotelList, ReportIssue } from "./Live.jsx";

const slides = [
   {
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Ramkund_Nashik.jpg/1280px-Ramkund_Nashik.jpg",
    title: "The sacred journey begins.",
    subtitle: "Discover the spirit of Ramkund.",
    tag: "RAMKUND · GODAVARI GHAT",
  },
   {
    image:
      "https://temple.yatradham.org/public/Product/temple/temple_wAES358f_202506301713070.jpg",
    title: "Discover timeless devotion.",
    subtitle: "Visit Kapaleshwar Mahadev.",
    tag: "KAPLESHWAR · PANCHAVATI",
  },
  {
    image:
      "https://upload.wikimedia.org/wikipedia/commons/6/6a/Tryambakeshvara1.jpg",
    title: "Where devotion meets heritage.",
    subtitle: "Experience the Trimbakeshwar Jyotirlinga.",
    tag: "TRIMBAKESHWAR · JYOTIRLINGA",
  },
  {
    image:
      "https://www.hlimg.com/images/things2do/738X538/ttd_1523604007m1.jpg?dpr=2.6&w=1200",
    title: "Walk through the Ramayana.",
    subtitle: "Explore sacred Sita Gufa.",
    tag: "SITA GUFA · PANCHAVATI",
  },
  {
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Anjaneri_lake_nashik.jpg?width=1600",
    title: "Find peace in the hills.",
    subtitle: "Discover the lush green beauty of Anjaneri.",
    tag: "ANJANERI · NASHIK",
  },
  
 
  {
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Nasik_cave_17.jpg?width=1600",
    title: "Explore ancient heritage.",
    subtitle: "Discover the Pandavleni Caves.",
    tag: "PANDAVLENI · NASHIK",
  },
  {
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Ramkund_Nashik.jpg/1280px-Ramkund_Nashik.jpg",
    title: "Prepare for Simhastha 2027.",
    subtitle: "Your Nashik journey starts here.",
    tag: "NASHIK · SIMHASTHA 2027",
  },
];
const places = [
  {
    name: "Trimbakeshwar Temple",
    category: "SACRED TEMPLE",
    description:
      "One of the twelve Jyotirlingas, near the source of the Godavari.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/6/6a/Tryambakeshvara1.jpg",
    location: "Trimbakeshwar, Nashik",
  },
  {
    name: "Ramkund",
    category: "HOLY GHAT",
    description:
      "A revered bathing ghat on the banks of the Godavari.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Ramkund_Nashik.jpg/1280px-Ramkund_Nashik.jpg",
    location: "Panchavati, Nashik",
  },
  {
    name: "Sita Gufa",
    category: "SPIRITUAL HERITAGE",
    description:
      "Explore a sacred place associated with the Ramayana.",
    image:
      "https://www.hlimg.com/images/things2do/738X538/ttd_1523604007m1.jpg?dpr=2.6&w=1200",
    location: "Panchavati, Nashik",
  },
  {
    name: "Anjaneri Hills",
    category: "NATURE & TREKKING",
    description:
      "Enjoy scenic green landscapes and the peaceful beauty of the hills.",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Anjaneri_lake_nashik.jpg?width=1000",
    location: "Anjaneri, Nashik",
  },
  {
    name: "Pandavleni Caves",
    category: "ANCIENT HERITAGE",
    description:
      "Discover ancient Buddhist caves and beautiful views of Nashik.",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Nasik_cave_17.jpg?width=1000",
    location: "Pandavleni, Nashik",
  },
  {
    name: "Kapaleshwar Temple",
    category: "SACRED TEMPLE",
    description:
      "Visit the historic Mahadev temple in the heart of Panchavati.",
    image:
      "https://temple.yatradham.org/public/Product/temple/temple_wAES358f_202506301713070.jpg",
    location: "Panchavati, Nashik",
  },
];

const services = [
  {
    icon: Hotel,
    title: "Hotels & Stay",
    description: "Find accommodation options for your Nashik visit.",
    link: "#hotels",
  },
  {
    icon: Compass,
    title: "Explore Nashik",
    description: "Discover temples, ghats and beautiful destinations.",
    link: "#explore",
  },
  {
    icon: Utensils,
    title: "Food & Restaurants",
    description: "Explore food options around the city.",
    link: "#restaurants",
  },
  {
    icon: ShieldCheck,
    title: "Emergency Help",
    description: "Keep important emergency contacts within reach.",
    link: "#emergency",
  },
];

function App() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  const nextSlide = () => {
    setActiveSlide((current) => (current + 1) % slides.length);
  };

  const previousSlide = () => {
    setActiveSlide(
      (current) => (current - 1 + slides.length) % slides.length
    );
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const slide = slides[activeSlide];

  return (
    <div className="app">
      {/* TOP ANNOUNCEMENT */}
      <div className="top-strip">
        <span>NASHIK–TRIMBAKESHWAR SIMHASTHA MAHAKUMBH 2027</span>
        <a
          href="https://nashik.gov.in/"
          target="_blank"
          rel="noreferrer"
        >
          Official information <ExternalLink size={13} />
        </a>
      </div>

      {/* NAVIGATION */}
      <header className="navbar">
        <a href="#home" className="brand">
          <span className="brand-icon">✨</span>
          <span>Kumbh<span className="brand-highlight">Sarthi</span></span>
        </a>

        <button
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#snan-dates" onClick={() => setMenuOpen(false)}>Snan Dates</a>
          <a href="#hotels" onClick={() => setMenuOpen(false)}>Hotels</a>
          <a href="#explore" onClick={() => setMenuOpen(false)}>Explore</a>
          <a href="#emergency" className="nav-cta" onClick={() => setMenuOpen(false)}>
            Get Assistance <ArrowRight size={17} />
          </a>
        </nav>
      </header>

      <main>
        {/* HERO IMAGE SLIDER */}
        <section className="hero-slider" id="home">
          <div
            className="hero-background"
            style={{ backgroundImage: `url("${slide.image}")` }}
          />

          <div className="hero-overlay" />

          <div className="hero-content" key={activeSlide}>
            <span className="hero-tag">
              <span className="tag-dot" />
              {slide.tag}
            </span>

            <h1>
              {slide.title}
              <span>{slide.subtitle}</span>
            </h1>

            <p>
              Your trusted independent visitor companion for the
              Nashik–Trimbakeshwar Simhastha.
            </p>

            <div className="hero-buttons">
              <a href="#snan-dates" className="btn-primary">
                Explore Snan Dates <ArrowRight size={18} />
              </a>

              <a href="#explore" className="btn-outline">
                Plan Your Visit
              </a>
            </div>
          </div>

          <div className="hero-location">
            NASHIK · MAHARASHTRA · INDIA
          </div>

          <div className="slider-controls">
            <button onClick={previousSlide} aria-label="Previous slide">
              <ArrowLeft size={18} />
            </button>

            <div className="slider-dots">
              {slides.map((item, index) => (
                <button
                  key={item.tag}
                  className={activeSlide === index ? "active" : ""}
                  onClick={() => setActiveSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            <button onClick={nextSlide} aria-label="Next slide">
              <ArrowRight size={18} />
            </button>
          </div>
        </section>

        {/* SIMHASTHA INTRO */}
        <section className="event-banner">
          <div>
            <span className="eyebrow">THE SACRED GATHERING</span>
            <h2>NASHIK SIMHASTHA MAHAKUMBH <span>2027</span></h2>
            <p>
              Get ready to explore Nashik and Trimbakeshwar.
              Follow official announcements for event information.
            </p>
          </div>

          <div className="event-highlight">
            <Waves size={32} />
            <div>
              <strong>A journey of faith</strong>
              <span>Along the sacred Godavari.</span>
            </div>
          </div>
        </section>

        {/* SNAN DATES */}
        <SnanDates />

        {/* SERVICES */}
        <section className="section-container services-section" id="services">
          <div className="section-heading">
            <span className="eyebrow">YOUR VISIT, MADE EASIER</span>
            <h2>Everything you <span>need</span></h2>
            <p>Useful services for a comfortable and safer Nashik visit.</p>
          </div>

          <div className="services-grid">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <a className="service-card" href={service.link} key={service.title}>
                  <div className="service-icon">
                    <Icon size={27} />
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <span className="service-link">
                    Explore service <ArrowRight size={16} />
                  </span>
                </a>
              );
            })}
          </div>
        </section>

        {/* EXPLORE PLACES */}
        <section className="section-container explore-section" id="explore">
          <div className="section-heading">
            <span className="eyebrow">SACRED NASHIK</span>
            <h2>Places worth <span>discovering.</span></h2>
            <p>
              Explore the spiritual heritage and natural beauty of Nashik.
            </p>
          </div>

          <div className="places-grid">
            {places.map((place) => (
              <article className="place-card" key={place.name}>
                <div className="place-image">
                  <img
                    src={place.image}
                    alt={place.name}
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />
                </div>

                <div className="place-info">
                  <span className="place-category">{place.category}</span>
                  <h3>{place.name}</h3>
                  <p>{place.description}</p>

                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.location)}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MapPin size={16} /> View directions <ArrowRight size={16} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* HOTELS */}
        <section className="section-container simple-feature" id="hotels">
          <div className="feature-icon"><Hotel size={30} /></div>
          <div>
            <span className="eyebrow">PLAN YOUR STAY</span>
            <h2>Find a place to <span>stay.</span></h2>
            <p>
              Explore hotels, lodges and guest houses around Nashik.
              Contact accommodation providers directly to confirm prices
              and room availability.
            </p>
            <a
              className="btn-primary"
              href="https://www.google.com/maps/search/hotels+in+Nashik/"
              target="_blank"
              rel="noreferrer"
            >
              Explore hotels <ArrowRight size={17} />
            </a>
          </div>
        </section>

        <HotelList />

        {/* RESTAURANTS */}
        <FoodSection />

        {/* EMERGENCY */}
        <section className="emergency-section" id="emergency">
          <div className="emergency-icon"><ShieldCheck size={30} /></div>
          <div>
            <span className="eyebrow">YOUR SAFETY MATTERS</span>
            <h2>Need emergency assistance?</h2>
            <p>
              For immediate emergency help in India, dial the national
              emergency number.
            </p>
          </div>
          <a href="tel:112" className="emergency-call">
            Call 112 <ArrowRight size={17} />
          </a>
           <a href="tel:112" className="emergency-call">
            Nashik City Police <ArrowRight size={17} />
          </a>
          
          
        </section>

        <ReportIssue />

        {/* VISITOR REMINDER */}
        <section className="visitor-note">
          <Heart size={22} />
          <p>
            Travel responsibly, respect local traditions and follow
            official safety and crowd-management instructions.
          </p>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="brand footer-brand">
          <span className="brand-icon">✨</span>
          <span>Kumbh<span className="brand-highlight">Sarthi</span></span>
        </a>

        <p>
          Discover Nashik, Experience Divinity .
        </p>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#snan-dates">Snan Dates</a>
          <a href="#explore">Explore</a>
          <a href="#emergency">Emergency</a>
        </div>

        <div className="footer-bottom">
          © 2026 KumbhSatrhi .
        </div>
      </footer>
    </div>
  );
}

export default App;