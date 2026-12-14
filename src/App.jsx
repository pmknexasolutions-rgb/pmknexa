import { useState, useEffect } from 'react'
import Services from './Services'
import logo from './assets/logo.jpg'
import team from './assets/team.webp'
import hero from './assets/hero.webp'

function Header() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (!open) return
    function closeMenu(event) {
      if (event.key === 'Escape' || event.target.closest?.('a')) setOpen(false)
    }
    document.addEventListener('keydown', closeMenu)
    document.addEventListener('click', closeMenu)
    return () => {
      document.removeEventListener('keydown', closeMenu)
      document.removeEventListener('click', closeMenu)
    }
  }, [open])

  return (
    <header className="wrap">
      <a className="logo" href="#home"><img src={logo} alt="PMK Nexa Solutions" /></a>
      <nav id="links" className={open ? 'open' : ''}>
        <a href="#home">Home</a>
        <a href="#services">Services</a>
        <a href="#about">About Us</a>
        <a href="#process">Our Process</a>
      </nav>
      <a className="btn" href="#contact">Let's Talk</a>
      <button aria-controls="links" aria-expanded={open} aria-label="Menu"
        onClick={() => setOpen(!open)}>{open ? '×' : '☰'}</button>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero wrap">
      <div className="copy">
        <svg className="curve" viewBox="0 0 160 70" fill="#75ce44" aria-hidden="true">
          <path d="M159 65Q96 -27 19 34L12 21 1 53 38 48 26 41Q91 -13 159 65M158 57Q107 -13 40 14Q110 -5 158 57"/>
        </svg>
        <h1>Grow Your<br />Business With <em>PMK</em>
          <br />
          <span>Nexa Solutions<svg viewBox="0 0 380 34" preserveAspectRatio="none" aria-hidden="true">
              <path d="M10 8Q-25 32 154 27T365 4M18 12Q-14 34 125 31" stroke="#74d044" fill="none" strokeWidth="3"/>
            </svg>
          </span>
        </h1>
        <p>From finding the right vendors to building your website and running campaigns, we bring the people and tools together for your next project.</p>
        <div className="actions">
          <a className="btn" href="#services">Learn More</a>
          <a href="#about">
            <i>↓</i> About us</a>
        </div>
      </div>
      <img className="art" src={hero} alt="Two business partners shaking hands" />
    </section>
  )
}

function About() {
  return (
    <div id="about">
      <section className="wrap section">
        <img src={team} alt="Colleagues reviewing a project" className="photo" />
        <div>
          <div className="label">About PMK Nexa</div>
          <h2>One team for your project.</h2>
          <p>Led by founder and CEO Prasanna Korikana, PMK Nexa Solutions works from Vizag and Rajam. We bring specialists together and give you one point of contact from planning to delivery.</p>
        </div>
      </section>
    </div>
  )
}

function Process() {
  return (
    <section className="wrap section">
      <div>
        <div className="label">Our Process</div>
        <h2>Your Growth.<br />Our Network.</h2>
      </div>
      <div className="steps" id="process">
        <div>
          <strong>Understand</strong>
          <p>We agree on your goals, budget and deadlines.</p>
        </div>
        <div>
          <strong>Connect</strong>
          <p>We match your project with the right partners.</p>
        </div>
        <div>
          <strong>Coordinate</strong>
          <p>We manage schedules and keep you updated.</p>
        </div>
        <div>
          <strong>Deliver</strong>
          <p>We review the results with you and hand over the work.</p>
        </div>
      </div>
    </section>
  )
}

function Leadership() {
  return (
    <section className="wrap section founder">
      <img className="portrait" src={logo} alt="PMK Nexa Solutions" />
      <div>
        <div className="label">Our Leadership</div>
        <h2>Prasanna Korikana</h2>
        <strong>Founder & CEO</strong>
        <p>Prasanna leads PMK’s work across business development, vendor partnerships, event operations and technology.</p>
        <a className="btn" href="#contact">Get in touch</a>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer id="contact">
      <div className="wrap">
        <div>
          <div className="label">Contact us</div>
          <h2>Let’s talk.</h2>
        </div>
        <div>
          <a href="mailto:pmknexasolutions@gmail.com">pmknexasolutions@gmail.com</a>
          <a href="tel:+918688007523">+91 86880 07523</a>
          <a href="https://wa.me/918688007523">Chat on WhatsApp</a>
        </div>
        <a href="#home">Back to top</a>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <About />
        <Process />
        <Leadership />
      </main>
      <Footer />
    </>
  )
}
