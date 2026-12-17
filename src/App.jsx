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

function App() {
  return (
    <>
      <Navbar />
    </>
  )
}

export default App