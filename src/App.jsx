import './App.css'

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-container">

        {/* ResConnect logo */}
        <a href="/" className="logo">
          Res<span>Connect</span>
          <span className="logo-dot">.</span>
        </a>

        {/* Navigation links */}
        <div className="nav-links">
          <a href="/">Home</a>
          <a href="#explore">Explore</a>
          <a href="#about">About</a>
        </div>

        {/* Authentication buttons */}
        <div className="nav-actions">
          <a href="#login" className="login-btn">
            Log in
          </a>

          <a href="#register" className="register-btn">
            Get started
          </a>
        </div>

      </div>
    </nav>
  )
}


function HeroSection() {
  return (
    <section className="hero">

      <div className="hero-container">

        {/* LEFT SIDE */}
        <div className="hero-content">

          <span className="hero-label">
            STUDENT LIVING, MADE EASIER
          </span>

          <h1>
            Find a place
            <br />
            to feel <span>at home.</span>
          </h1>

          <p className="hero-description">
            Discover student accommodation in George.
            Explore residences, compare your options and
            hear what other students have to say.
          </p>

          <div className="hero-search">
            <div className="search-input">
              <span>⌕</span>
              <input
                type="text"
                placeholder="Search by residence or location"
              />
            </div>

            <button className="search-button">
              Search
            </button>
          </div>

          <div className="hero-trust">
            <span className="trust-icon">✓</span>
            <p>Discover. Compare. Find your place.</p>
          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="hero-visual">

          <div className="hero-image">
            <div className="image-overlay">
              <span>YOUR NEXT CHAPTER STARTS HERE</span>
            </div>
          </div>

          <div className="floating-card">
            <div className="floating-icon">⌂</div>

            <div>
              <strong>Find your space</strong>
              <p>Explore student living in George</p>
            </div>
          </div>

          <div className="decorative-circle"></div>

        </div>

      </div>

    </section>
  )
}

function App() {
  return (
    <>
      <Navbar />
      <HeroSection />
    </>
  )
}

export default App