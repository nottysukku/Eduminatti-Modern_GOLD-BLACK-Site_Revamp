import React, { useState } from "react";

// Small lazy image component that shows a blurred placeholder until loaded
function LazyImage({ src, alt, className = "", width, height }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className={`img-wrap ${className}`} style={{ width, height }}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={`blur-up ${loaded ? "loaded" : ""}`}
        onLoad={() => setLoaded(true)}
        width={width}
        height={height}
      />
    </div>
  );
}

const schools = [
  {
    id: 1,
    name: "Oakridge Academy",
    img: "https://picsum.photos/seed/school1/800/600",
    location: "Dehradun",
    rating: 4.8,
    seats: 450,
    fees: "₹2.2L/yr",
    snippet:
      "Strong academics with emphasis on outdoor learning, sports facilities and international curriculum.",
  },
  {
    id: 2,
    name: "Hillside Residential",
    img: "https://picsum.photos/seed/school2/800/600",
    location: "Rajpur Road",
    rating: 4.6,
    seats: 380,
    fees: "₹1.8L/yr",
    snippet: "Holistic development, weekly excursions, and small class sizes.",
  },
  {
    id: 3,
    name: "Riverdale International",
    img: "https://picsum.photos/seed/school3/800/600",
    location: "Near Mussoorie",
    rating: 4.9,
    seats: 520,
    fees: "₹2.5L/yr",
    snippet: "IB & Cambridge programs, strong arts and STEM labs.",
  },
];

export default function EduMinattiRedesign() {
  return (
    <div className="site-root">
      {/* Sticky Navigation */}
      <header className="site-nav sticky top-0">
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div className="logo-mark" />
            <div>
              <div className="brand-title">EduMinatti</div>
              <div className="brand-sub">Boarding Schools & Insights</div>
            </div>
          </div>
          <nav className="nav-links">
            <a className="nav-link">Home</a>
            <a className="nav-link">Schools</a>
            <a className="nav-link">Guides</a>
            <a className="nav-link">Admissions</a>
            <button className="btn-primary">Get Advice</button>
          </nav>
          <button className="btn-icon">☰</button>
        </div>
      </header>

      {/* Main Layout */}
      <div className="container">
        <div className="layout-grid">
          {/* Left Sidebar */}
          <aside className="sidebar">
            <h4>Explore</h4>
            <nav>
              <a>All Schools</a>
              <a>Top Rated</a>
              <a>By Board</a>
              <a>By Fees</a>
              <a>Admissions</a>
              <a>Reviews</a>
            </nav>
            
            <div className="sidebar-filter">
              <h5>Quick Filters</h5>
              <label><input type="checkbox" /> Boarding</label>
              <label><input type="checkbox" /> Day School</label>
              <label><input type="checkbox" /> IB/IGCSE</label>
              <label><input type="checkbox" /> Scholarships</label>
            </div>
          </aside>

          {/* Main Content */}
          <main>
            {/* Hero Section */}
            <section className="hero" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0' }}>
              <div className="hero-content">
                <h2>Boarding Schools in Dehradun — Complete Guide</h2>
                <p>Curated reviews, facility breakdowns, admission timelines and expert tips to navigate residential school admissions.</p>
                <div className="hero-actions">
                  <button className="btn-ghost">Explore Schools</button>
                  <button className="btn-primary">Get Counselling</button>
                </div>
              </div>
              <div className="hero-media">
                <LazyImage src={schools[0].img} alt={schools[0].name} width="100%" height="300px" />
              </div>
            </section>

            {/* Section Header */}
            <div className="section-header">
              <h3>Featured Schools</h3>
              <div className="section-meta">Showing {schools.length} results</div>
            </div>

            {/* Posts Grid */}
            <section className="posts-grid">
              {schools.map((s, idx) => (
                <article key={s.id} className="post-card reveal-up" style={{ animationDelay: `${idx * 100}ms` }}>
                  <LazyImage src={s.img} alt={s.name} height="220px" />
                  <div className="post-card-content">
                    <div className="post-meta">
                      <span>{s.location} • {s.seats} seats</span>
                      <span>{s.rating} ★ • {s.fees}</span>
                    </div>
                    <h4>{s.name}</h4>
                    <p>{s.snippet}</p>
                    <div className="post-actions">
                      <button className="btn-outline">Read more</button>
                      <button className="btn-small">Visit Site</button>
                    </div>
                  </div>
                </article>
              ))}
            </section>
          </main>

          {/* Right Sidebar */}
          <aside>
            <div className="ad-card featured float-ad">
              <div className="ad-label">Sponsored</div>
              <LazyImage src="https://picsum.photos/seed/ad1/400/200" alt="ad" height="160px" />
              <p>Admissions open for 2026 — scholarship offers available.</p>
              <button className="btn-primary">Learn More</button>
            </div>

            <div className="ad-card">
              <div className="ad-label">Advertisement</div>
              <LazyImage src="https://picsum.photos/seed/ad2/400/220" alt="ad2" height="180px" />
              <p style={{ fontSize: '12px', marginTop: '8px' }}>Local tutors & summer programs</p>
            </div>

            <div className="newsletter">
              <h5>Newsletter</h5>
              <p>Get weekly updates on top boarding schools, tours and open days.</p>
              <input type="email" placeholder="Your email" />
              <button className="btn-primary">Subscribe</button>
            </div>
          </aside>
        </div>
      </div>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="brand-title" style={{ marginBottom: '12px' }}>EduMinatti</div>
              <p>Helping families find the right residential schools with trusted reviews and guidance.</p>
            </div>
            <div>
              <h5>Explore</h5>
              <ul>
                <li>School Reviews</li>
                <li>Admission Calendar</li>
                <li>Scholarships</li>
                <li>Student Life</li>
              </ul>
            </div>
            <div>
              <h5>Contact</h5>
              <p>support@eduminatti.example</p>
              <p style={{ marginTop: '8px' }}>+91 (123) 456-7890</p>
            </div>
          </div>
          <div className="footer-bottom">
            © 2025 EduMinatti — All rights reserved
          </div>
        </div>
      </footer>
    </div>
  );
}
