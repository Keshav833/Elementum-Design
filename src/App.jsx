import { useEffect, useState } from 'react'
import './App.css'

const heroPeople = [
  { id: 'p1', src: 'https://randomuser.me/api/portraits/men/75.jpg', alt: 'Creative strategist portrait' },
  { id: 'p2', src: 'https://randomuser.me/api/portraits/men/36.jpg', alt: 'Brand consultant portrait' },
  { id: 'p3', src: 'https://randomuser.me/api/portraits/men/12.jpg', alt: 'Design lead portrait' },
  { id: 'p4', src: 'https://randomuser.me/api/portraits/men/67.jpg', alt: 'Research specialist portrait' },
  { id: 'p5', src: 'https://randomuser.me/api/portraits/men/22.jpg', alt: 'Digital expert portrait' },
  { id: 'p6', src: 'https://randomuser.me/api/portraits/men/54.jpg', alt: 'Creative producer portrait' },
  { id: 'p7', src: 'https://randomuser.me/api/portraits/men/77.jpg', alt: 'Marketing strategist portrait' },
  { id: 'p8', src: 'https://randomuser.me/api/portraits/women/44.jpg', alt: 'Communications lead portrait' },
]

const leftTestimonials = [
  'https://randomuser.me/api/portraits/men/41.jpg',
  'https://randomuser.me/api/portraits/women/29.jpg',
  'https://randomuser.me/api/portraits/men/63.jpg',
]

const rightTestimonials = [
  'https://randomuser.me/api/portraits/men/88.jpg',
  'https://randomuser.me/api/portraits/men/52.jpg',
  'https://randomuser.me/api/portraits/women/71.jpg',
]

const testimonialCircles = [
  { id: 'circle-1', src: leftTestimonials[0], alt: 'Customer portrait 1' },
  { id: 'circle-2', src: leftTestimonials[1], alt: 'Customer portrait 2' },
  { id: 'circle-3', src: leftTestimonials[2], alt: 'Customer portrait 3' },
  { id: 'circle-4', src: rightTestimonials[0], alt: 'Customer portrait 4' },
  { id: 'circle-5', src: rightTestimonials[1], alt: 'Customer portrait 5' },
  { id: 'circle-6', src: rightTestimonials[2], alt: 'Customer portrait 6' },
]

const offers = [
  {
    label: 'Office of multiple interest content',
    service: 'Collaborative & partnership',
  },
  {
    label: 'The hanger US Air force digital experiments',
    service: 'We talk about our weight',
  },
  {
    label: 'Delta faucet content, social, digital',
    service: 'Piloting digital confidence',
  },
]

function HighlightLine({ children, viewBox = '0 0 200 12' }) {
  return (
    <span className="hl-underline">
      {children}
      <img className="hl-scribble" src="/scribble.png" alt="" aria-hidden="true" />
    </span>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 },
    )

    elements.forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 900) {
        setMenuOpen(false)
      }
    }

    window.addEventListener('resize', handleResize)

    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <div className="page-shell">
      <nav className="site-nav">
        <a className="logo" href="#hero">
          Elementum
        </a>

        <ul className={`nav-links ${menuOpen ? 'nav-links-open' : ''}`}>
          <li><a href="#hero" onClick={() => setMenuOpen(false)}>Home</a></li>
          <li><a href="#tomorrow" onClick={() => setMenuOpen(false)}>Studio</a></li>
          <li><a href="#offer" onClick={() => setMenuOpen(false)}>Services</a></li>
          <li><a href="#footer" onClick={() => setMenuOpen(false)}>Contact</a></li>
          <li><a href="#testimonial" onClick={() => setMenuOpen(false)}>FAQ&apos;s</a></li>
        </ul>

        <button
          className={`hamburger ${menuOpen ? 'hamburger-open' : ''}`}
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      <main>
        <section className="hero" id="hero">
          <div className="blob-left" aria-hidden="true">
            <svg viewBox="0 0 90 200" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M68 8 C28 28, -8 68, 18 108 C48 148, 78 166, 48 198" stroke="#f07060" strokeWidth="3" fill="none" strokeLinecap="round" />
              <path d="M48 28 C14 58, 4 98, 28 128 C52 158, 58 186, 36 198" stroke="#0e0e0e" strokeWidth="3" fill="none" strokeLinecap="round" />
            </svg>
          </div>

          <h1 className="headline">
            The <HighlightLine>thinkers</HighlightLine> and
            <br />
            doers were <span className="hl-pink">changing</span>
            <br />
            the <span className="hl-mint">status</span> Quo with
          </h1>

          <p className="subtext">
            We are a team of strategists, designers, communicators, researchers. Together, we believe that progress
            only happens when you refuse to play things safe.
          </p>

          <div className="photos" aria-label="Team members">
            {heroPeople.map((person) => (
              <div key={person.id} className={`photo-item ${person.id}`}>
                <img src={person.src} alt={person.alt} />
              </div>
            ))}
          </div>
        </section>

        <section className="section-block">
          <div className="tomorrow reveal" id="tomorrow">
            <div className="tomorrow-text">
              <h2>
                <span className="line-nowrap">
                  <HighlightLine viewBox="0 0 160 12">Tomorrow</HighlightLine> should
                </span>
                <br />
                <span className="line-nowrap">be better than today</span>
              </h2>
              <p>
                We are a team of strategists, designers, communicators, researchers. Together, we believe that progress
                only happens when you refuse to play things safe.
              </p>
              <a href="#offer" className="read-more">
                Read more <span aria-hidden="true">——</span>
              </a>
            </div>

            <div className="tomorrow-img">
              <div className="pink-glow" />
              <div className="circle-img">
                <img
                  src="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=600&q=80"
                  alt="Team collaborating in a meeting"
                />
              </div>
              <div className="tri tri-1" />
              <div className="tri tri-2" />
            </div>
          </div>
        </section>

        <div className="connector-wrap" aria-hidden="true">
          <img className="squiggle-connector" src="/line1.png" alt="" />
        </div>

        <section className="section-block section-progress">
          <div className="progress reveal">
            <div className="progress-img">
              <div className="circle-img">
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80"
                  alt="Creative team working together"
                />
              </div>
              <div className="tri tri-1" />
              <div className="tri tri-2" />
            </div>

            <div className="progress-text">
              <h2>
                <span className="line-nowrap">See how we can</span>
                <br />
                <span className="line-nowrap">help you progress</span>
              </h2>
              <p>
                We add a layer of fearless insights and action that allows change makers to accelerate their progress in
                areas such as brand, design, digital, comms and social research.
              </p>
              <a href="#offer" className="read-more">
                Read more <span aria-hidden="true">——</span>
              </a>
            </div>
          </div>
        </section>

        <section className="offer reveal" id="offer">
          <div className="offer-header">
            <h2>
              What we <span className="hl-mint-box">can</span>
              <br />
              offer you!
            </h2>

            <div className="squiggle-right" aria-hidden="true">
              <img className="offer-line" src="/line1.png" alt="" />
            </div>
          </div>

          <table className="offer-table">
            <tbody>
              {offers.map((offer) => (
                <tr key={offer.service}>
                  <td className="col-label">{offer.label}</td>
                  <td className="col-service">
                    {offer.service === 'Piloting digital confidence' ? (
                      <>
                        Piloting digital <span className="highlight-inline">confidence</span>
                      </>
                    ) : (
                      offer.service
                    )}
                  </td>
                  <td className="col-arrow">
                    <span aria-hidden="true">→</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="testimonial reveal" id="testimonial">
          <div className="testimonial-stage">
            {testimonialCircles.map((circle) => (
              <div key={circle.id} className={`testi-avatar testi-float ${circle.id}`}>
                <img src={circle.src} alt={circle.alt} />
              </div>
            ))}

            <div className="testi-copy">
              <h2>
                What our customer
                <br />
                says <HighlightLine viewBox="0 0 140 12">About Us</HighlightLine>
              </h2>
            </div>

            <div className="testi-card">
              <div className="quote-mark">&ldquo;</div>
              <p>
                Elementum delivered the site with in the timeline as they requested. In the end, the client found a
                50% increase in traffic with in days since its launch. They also had an impressive ability to use
                technologies that the company hasn&apos;t used, which have also proved to be easy to use and reliable
              </p>
              <div className="end-quote">&rdquo;</div>
            </div>
          </div>
        </section>

        <section className="newsletter reveal">
          <h2>
            Subscribe to
            <br />
            our newsletter
          </h2>
          <p>To make your stay special and even more memorable</p>
          <button className="newsletter-btn" type="button">
            Subscribe Now
          </button>
        </section>
      </main>
      <div className="section-divider" aria-hidden="true">
        <div className="line" />
      </div>
      <footer id="footer">
        <div className="footer-grid">
          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li><a href="#hero">Home</a></li>
              <li><a href="#tomorrow">Studio</a></li>
              <li><a href="#offer">Services</a></li>
              <li><a href="#footer">Blog</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Terms & Policies</h4>
            <ul>
              <li><a href="#footer">Privacy Policy</a></li>
              <li><a href="#footer">Terms & Conditions</a></li>
              <li><a href="#footer">Custom</a></li>
              <li><a href="#footer">Accessibility</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Follow Us</h4>
            <ul>
              <li><a href="https://instagram.com">Instagram</a></li>
              <li><a href="https://linkedin.com">LinkedIn</a></li>
              <li><a href="https://youtube.com">Youtube</a></li>
              <li><a href="https://twitter.com">Twitter</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <p className="address">
              1498a Mulberry, STE
              <br />
              2D Chicago, IL 49842
            </p>
            <p className="address spaced-address">
              329-4647 8130
              <br />
              info@elementum.com
            </p>
          </div>
        </div>

        <div className="footer-bottom">©2025 Elementum. All rights reserved.</div>
      </footer>
    </div>
  )
}

export default App
