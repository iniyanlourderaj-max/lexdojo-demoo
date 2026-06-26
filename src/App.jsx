import { useState } from 'react'
import './App.css'

// Replace these image paths when you add final client-approved photos.
const imageSlots = {
  hero: '/images/4k/image2-4k.jpg',
  family: '/images/4k/image1-4k.jpg',
  instructor: '/images/4k/image3-4k.jpg',
  gallery: [
    '/images/4k/image-4k.jpg',
    '/images/4k/image1-4k.jpg',
    '/images/4k/image2-4k.jpg',
    '/images/4k/image4-4k.jpg',
    '/images/4k/image5-4k.jpg',
    '/images/4k/image6-4k.jpg',
  ],
}

// Replace this with the live booking URL when ready.
const bookingLink = '#contact'

const programs = [
  {
    title: 'Kids Karate',
    eyebrow: 'Ages 6 and older',
    image: '/images/4k/image5-4k.jpg',
    description:
      'Foundational karate classes that build confidence, coordination, discipline, and respect in a supportive environment.',
  },
  {
    title: 'Teen Martial Arts',
    eyebrow: 'Focus and resilience',
    image: '/images/4k/image4-4k.jpg',
    description:
      'Skill-building sessions for teens who want practical self-defense, better fitness, and a stronger mindset.',
  },
  {
    title: 'Adult Karate',
    eyebrow: 'Strength at every level',
    image: '/images/4k/image2-4k.jpg',
    description:
      'Modern Shito-Ryu training for adults looking to improve mobility, conditioning, confidence, and technique.',
  },
  {
    title: 'Family Training',
    eyebrow: 'Train together',
    image: '/images/4k/image1-4k.jpg',
    description:
      'Interactive classes designed for families to bond, grow, and share the art of karate together.',
  },
]

const features = [
  'Confidence',
  'Discipline',
  'Self-Defense',
  'Fitness',
  'Community',
  'Experienced Coaching',
]

const instructors = [
  {
    name: 'Mr. Dipen Adhikari',
    role: 'Head Instructor',
    bio: 'Founder of Lex Dojo, guiding students with structured Shito-Ryu karate training and a steady focus on respect, growth, and character.',
    image: '/images/4k/image3-4k.jpg',
  },
  {
    name: 'Sensei Maya Patel',
    role: 'Youth Programs',
    bio: 'Known for helping young students build confidence, focus, and strong fundamentals through patient, energetic coaching.',
    image: '/images/4k/image4-4k.jpg',
  },
  {
    name: 'Coach Adrian Lee',
    role: 'Adult & Competition Training',
    bio: 'Leads practical sessions for self-defense, conditioning, sparring preparation, and advanced skill development.',
    image: '/images/4k/image6-4k.jpg',
  },
]

const schedule = [
  ['Monday', 'Kids Fundamentals', '5:30 PM'],
  ['Tuesday', 'Teen Martial Arts', '6:15 PM'],
  ['Wednesday', 'Adult Karate', '7:00 PM'],
  ['Thursday', 'Family Karate', '6:00 PM'],
  ['Saturday', 'Open Hours', '2:00 PM - 5:30 PM'],
]

const testimonials = [
  {
    quote:
      'Lex Dojo helped our son become more confident and focused within the first month. The coaches truly care.',
    author: 'Parent of a youth student',
    label: '01',
  },
  {
    quote:
      'The training is challenging, respectful, and welcoming. I feel stronger every week.',
    author: 'Adult student',
    label: '02',
  },
  {
    quote:
      'A great community for families. The instructors balance discipline with encouragement beautifully.',
    author: 'Lexington family',
    label: '03',
  },
]

function ImageBlock({ src, className = '', label }) {
  return src ? (
    <img className={`image-block ${className}`} src={src} alt={label} />
  ) : (
    <div className={`image-block image-placeholder ${className}`} aria-label={label}>
      <span>{label}</span>
    </div>
  )
}

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <main>
      <nav className="nav">
        <a className="brand" href="#top" aria-label="Lex Dojo home">
          <img className="brand-logo" src="/images/4k/image7-4k.jpg" alt="Lex Dojo logo" />
          <span>Lex Dojo</span>
        </a>
        <div className="nav-links" aria-label="Primary navigation">
          <a href="#programs">Programs</a>
          <a href="#about">About</a>
          <a href="#instructors">Instructors</a>
          <a href="#schedule">Schedule</a>
          <a href="#gallery">Gallery</a>
          <a href="#visit">Visit</a>
          <a href="#contact">Contact</a>
        </div>
        <a className="button button-small" href={bookingLink}>
          Free Trial
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span>Menu</span>
          <i aria-hidden="true"></i>
        </button>
        <div className={`mobile-menu ${isMenuOpen ? 'is-open' : ''}`} id="mobile-menu">
          <a href="#programs" onClick={closeMenu}>Programs</a>
          <a href="#about" onClick={closeMenu}>Why Lex</a>
          <a href="#instructors" onClick={closeMenu}>Coaches</a>
          <a href="#schedule" onClick={closeMenu}>Schedule</a>
          <a href="#gallery" onClick={closeMenu}>Gallery</a>
          <a href="#visit" onClick={closeMenu}>Visit</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </div>
      </nav>

      <section className="hero-section" id="top">
        <div className="hero-bg">
          <ImageBlock src={imageSlots.hero} className="hero-photo" label="Karate training photo" />
        </div>
        <div className="hero-content">
          <p className="kicker">Lexington's premier karate academy</p>
          <h1>Build Confidence. Discipline. Strength.</h1>
          <p className="hero-copy">
            Modern karate training for kids, teens, and adults in a supportive community.
          </p>
          <div className="hero-actions">
            <a className="button" href={bookingLink}>
              Start Free Trial
            </a>
            <a className="button button-ghost" href="#programs">
              View Programs
            </a>
          </div>
          <div className="stats" aria-label="Lex Dojo highlights">
            <div>
              <strong>6+</strong>
              <span>Years Training</span>
            </div>
            <div>
              <strong>200+</strong>
              <span>Students</span>
            </div>
            <div>
              <strong>12</strong>
              <span>Classes Weekly</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-light" id="programs">
        <div className="section-heading">
          <p className="kicker">Programs</p>
          <h2>Explore our karate classes today</h2>
          <p>
            Offering a range of classes for beginners to advanced students, Lex Dojo provides
            exceptional training focused on self-defense, discipline, and physical fitness.
          </p>
        </div>
        <div className="program-grid">
          {programs.map((program) => (
            <article className="program-card" key={program.title}>
              <ImageBlock src={program.image} className="program-image" label={`${program.title} class`} />
              <p>{program.eyebrow}</p>
              <h3>{program.title}</h3>
              <span>{program.description}</span>
              <a href={bookingLink}>Learn More</a>
            </article>
          ))}
        </div>
      </section>

      <section className="section split-section" id="about">
        <div>
          <p className="kicker">Why Choose Lex Dojo</p>
          <h2>Unlock your potential in karate</h2>
          <p className="section-copy">
            Experience growth, fitness, and confidence through martial arts. Students learn respect
            and focus through structured training that meets them at their current skill level.
          </p>
        </div>
        <div className="feature-grid">
          {features.map((feature, index) => (
            <article className="feature-card" key={feature}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{feature}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-light" id="instructors">
        <div className="section-heading">
          <p className="kicker">Instructors</p>
          <h2>Experienced coaching with a personal standard</h2>
        </div>
        <div className="instructor-grid">
          {instructors.map((instructor, index) => (
            <article className="instructor-card" key={instructor.name}>
              <ImageBlock
                src={instructor.image || (index === 0 ? imageSlots.instructor : '')}
                className="portrait"
                label={`${instructor.name} portrait`}
              />
              <div>
                <p>{instructor.role}</p>
                <h3>{instructor.name}</h3>
                <span>{instructor.bio}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section schedule-section" id="schedule">
        <div className="section-heading align-left">
          <p className="kicker">Schedule Preview</p>
          <h2>Train during the week or visit weekend open hours</h2>
        </div>
        <div className="schedule-card">
          {schedule.map(([day, className, time]) => (
            <div className="schedule-row" key={`${day}-${className}`}>
              <span>{day}</span>
              <strong>{className}</strong>
              <em>{time}</em>
            </div>
          ))}
        </div>
      </section>

      <section className="section testimonials-section">
        <div className="testimonial-heading">
          <div>
            <p className="kicker">From the academy</p>
            <h2>What our members say.</h2>
          </div>
          <p>
            Real experiences from students and families who train, learn, and grow together at Lex
            Dojo.
          </p>
        </div>
        <div className="testimonial-grid">
          {testimonials.map((testimonial) => (
            <article className="testimonial-card" key={testimonial.author}>
              <div className="testimonial-meta">
                <span>{testimonial.label}</span>
                <strong aria-label="Five star review">*****</strong>
              </div>
              <p>"{testimonial.quote}"</p>
              <small>{testimonial.author}</small>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-light gallery-section" id="gallery">
        <div className="section-heading">
          <p className="kicker">Gallery</p>
          <h2>A look inside the Lex Dojo experience</h2>
        </div>
        <div className="gallery-slider" aria-label="Lex Dojo photo slideshow">
          {imageSlots.gallery.map((src, index) => (
            <figure className="gallery-slide" key={`gallery-${index}`}>
              <ImageBlock src={src} label={`Lex Dojo gallery image ${index + 1}`} />
            </figure>
          ))}
        </div>
      </section>

      <section className="final-cta">
        <ImageBlock src={imageSlots.family} className="cta-photo" label="Lex Dojo karate family" />
        <div>
          <p className="kicker">Join our karate family</p>
          <h2>Ready to start your training?</h2>
          <a className="button" href={bookingLink}>
            Book Your Free Trial
          </a>
        </div>
      </section>

      <section className="section map-section" id="visit">
        <div className="map-copy">
          <p className="kicker">Visit Lex Dojo</p>
          <h2>Find the dojo and start your first class.</h2>
          <p>
            Stop by our Lexington training space, meet the coaches, and see how our classes help
            students build confidence, discipline, and strength.
          </p>
          <div className="map-actions">
            <a
              className="button"
              href="https://www.google.com/maps/search/?api=1&query=Lex+Dojo+Karate"
              target="_blank"
              rel="noreferrer"
            >
              Get Directions
            </a>
            <a className="button button-ghost" href={bookingLink}>
              Book Free Trial
            </a>
          </div>
        </div>
        <div className="map-frame">
          <iframe
            title="Lex Dojo Karate location map"
            src="https://www.google.com/maps?q=Lex+Dojo+Karate&output=embed"
            width="100%"
            height="520"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

      <footer className="footer" id="contact">
        <div>
          <a className="brand" href="#top" aria-label="Lex Dojo home">
            <img className="brand-logo" src="/images/4k/image7-4k.jpg" alt="Lex Dojo logo" />
            <span>Lex Dojo</span>
          </a>
          <p>Shito-Ryu style karate dojo serving Lexington, Kentucky.</p>
        </div>
        <div className="footer-contact">
          {/* Replace phone number, email, address, and social links with live client details. */}
          <p>Email: contact@lexdojo.com</p>
          <p>Phone: 859-420-8468</p>
          <p>Office: 2350 Woodhill Dr, Suite #256</p>
          <div className="socials">
            <a href="#top">Instagram</a>
            <a href="#top">Facebook</a>
            <a href="#top">YouTube</a>
          </div>
        </div>
        <p className="copyright">Copyright (c) 2026 Lex Dojo</p>
      </footer>
    </main>
  )
}

export default App
