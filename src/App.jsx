import React, { useEffect, useState } from 'react';

import anniversaryImg from './assets/images/anniversary.jpg';
import birthdayImg from './assets/images/birthday.jpg';
import haldiImg from './assets/images/haldi.jpg';
import mandapImg from './assets/images/mandap.jpg';
import receptionImg from './assets/images/reception.jpg';
import stageImg from './assets/images/stage.jpg';
import logoFull from './assets/logo-full.png';
import logoIcon from './assets/logo-icon.png';

const WA = 'https://wa.me/918423848321';

const photos = {
  hero: receptionImg,
  mandap: mandapImg,
  stage: stageImg,
  reception: receptionImg,
  haldi: haldiImg,
  birthday: birthdayImg,
  anniversary: anniversaryImg,
  detail: stageImg
};

const services = [
  {
    name: 'Wedding Decoration',
    desc: 'The whole wedding dressed as one look — entrance, mandap, stage, guest seating and lighting planned together for your venue.',
    icon: '✧',
    img: photos.mandap,
    alt: 'Wedding venue decorated with draped fabric, flowers and warm lighting'
  },
  {
    name: 'Mandap & Wedding Stage',
    desc: 'Mandap and stage decoration with floral panels, drapes, pillars and lighting, sized to your venue and seating.',
    icon: '❋',
    img: photos.stage,
    alt: 'Wedding mandap and stage with floral pillars and ambient lighting'
  },
  {
    name: 'Engagement & Reception',
    desc: 'Engagement and reception stage decor, floral arches, selfie corners and banquet table styling.',
    icon: '♡',
    img: photos.reception,
    alt: 'Reception hall with a decorated stage, floral arch and styled tables'
  },
  {
    name: 'Haldi & Mehndi',
    desc: 'Marigold backdrops, floral swings, low seating and photo corners for haldi and mehndi — at home or at a venue.',
    icon: '✿',
    img: photos.haldi,
    alt: 'Marigold-decorated swing and seating set up for a haldi function'
  },
  {
    name: 'Birthday Decoration',
    desc: 'Balloon setups, themed backdrops, name signage and cake-table styling for children’s and adult birthdays.',
    icon: '✦',
    img: photos.birthday,
    alt: 'Birthday corner with a balloon arch, backdrop and decorated cake table'
  },
  {
    name: 'Anniversary & Family Functions',
    desc: 'Anniversary and family function decoration — a candlelit corner at home or a larger hall setup with lights and flowers.',
    icon: '❀',
    img: photos.anniversary,
    alt: 'Anniversary setup with candles, flowers and soft evening lighting'
  }
];

const gallery = [
  { title: 'Floral Mandap Backdrop', type: 'Mandap', img: photos.mandap, size: 'tall', alt: 'Mandap backdrop with floral panels and draped fabric' },
  { title: 'Marigold Haldi Swing', type: 'Haldi', img: photos.haldi, alt: 'Marigold-decorated swing for a haldi function' },
  { title: 'Reception Stage & Seating', type: 'Reception', img: photos.reception, size: 'wide', alt: 'Reception stage with floral arch and decorated guest seating' },
  { title: 'Floral Entrance Stage', type: 'Wedding', img: photos.stage, alt: 'Wedding stage decorated with flowers and warm lighting' },
  { title: 'Anniversary Candlelit Corner', type: 'Anniversary', img: photos.anniversary, alt: 'Anniversary corner with candles, flowers and fairy lights' },
  { title: 'Pillar & Drape Mandap', type: 'Mandap', img: photos.mandap, size: 'tall', alt: 'Mandap with floral pillars, drapes and a patterned floor' },
  { title: 'Balloon Birthday Corner', type: 'Birthday', img: photos.birthday, alt: 'Birthday corner with balloon arch, backdrop and cake table' },
  { title: 'Floral & Crystal Detail', type: 'Floral', img: photos.stage, alt: 'Close view of floral and crystal decoration detail' }
];

const faqs = [
  {
    q: 'Do you decorate venues in Jhansi as well as Mauranipur?',
    a: 'Yes. We are based in Mauranipur, in Jhansi district, and decorate functions in both Mauranipur and Jhansi city — banquet halls, farmhouses, hotels, community halls and homes. For towns elsewhere in the district, send us the venue location and we will confirm whether we can cover it.'
  },
  {
    q: 'Can you work with a small budget?',
    a: 'Yes. A single-function home setup — a backdrop, flowers and lights for a haldi or birthday — costs far less than a full wedding. Tell us your budget range first and we will suggest a design that fits it, rather than a package that does not.'
  },
  {
    q: 'What does wedding decoration usually include?',
    a: 'A full wedding setup usually covers the entrance, mandap or stage, guest seating, photo corners and lighting. Haldi, mehndi and reception decoration can be added as separate functions. Tell us which functions you are holding and we will quote for exactly those.'
  },
  {
    q: 'Do you handle catering, music or photography?',
    a: 'No. We are a decoration service, not a full event management agency. Your caterer, DJ and photographer stay separate, which keeps the decoration quote clear about what is and is not included.'
  },
  {
    q: 'How far in advance should we book?',
    a: 'As early as you can, especially for wedding-season dates, which fill up first. For a single function with a simple design a few days is often enough — message us your date and we will tell you honestly whether it is workable.'
  },
  {
    q: 'Do you visit the venue before quoting?',
    a: 'For weddings and larger functions, yes where possible, or we work from clear photos and video of the space. Ceiling height, entry width and power supply all change what can be built, so the venue matters to the quote.'
  }
];

function Arrow({ diagonal = false }) {
  return <span className="arrow-icon" aria-hidden="true">{diagonal ? '↗' : '→'}</span>;
}

function WhatsAppIcon({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.17 8.17 0 0 1-1.25-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.23 8.23zm4.52-6.17c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.17-.25.25-.42.08-.17.04-.31-.02-.43s-.56-1.34-.76-1.84c-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.53.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.07-.12-.23-.19-.48-.31z"/>
    </svg>
  );
}

function WhatsAppLink({ children, className = 'btn btn-gold', message }) {
  const href = message ? `${WA}?text=${encodeURIComponent(message)}` : WA;
  return (
    <a className={className} href={href} target="_blank" rel="noreferrer">
      {children || <>Enquire on WhatsApp <Arrow diagonal /></>}
    </a>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activePhoto, setActivePhoto] = useState(null);
  const [activeFilter, setActiveFilter] = useState('All');
  const [form, setForm] = useState({ name: '', event: '', date: '', location: '', message: '' });
  const [formError, setFormError] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const filters = ['All', 'Wedding', 'Mandap', 'Reception', 'Haldi', 'Birthday', 'Anniversary'];
  const visibleGallery = gallery.filter(item => activeFilter === 'All' || item.type === activeFilter);

  // Scroll Progress and Header Elevation
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / totalHeight) * 100)));
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll Reveal Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    const elements = document.querySelectorAll('.reveal');
    elements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, [visibleGallery]);

  // Modal Overflow
  useEffect(() => {
    document.body.style.overflow = activePhoto ? 'hidden' : '';
    const onKey = e => { if (e.key === 'Escape') setActivePhoto(null); };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [activePhoto]);

  const update = e => setForm({ ...form, [e.target.name]: e.target.value });
  
  const submitEnquiry = e => {
    e.preventDefault();
    if (!form.name.trim() || !form.event || !form.location.trim()) {
      setFormError('Please add your name, event type and event location.');
      return;
    }
    setFormError('');
    const message = `Hello Piyush Event & Decoration! I'd like to enquire about an event.\n\nName: ${form.name}\nEvent type: ${form.event}\nEvent date: ${form.date || 'Not decided'}\nLocation: ${form.location}\nMessage: ${form.message || 'Please share details and a custom quote.'}`;
    window.open(`${WA}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      {/* Scroll Progress Bar */}
      <div className="scroll-progress-bar" style={{ width: `${scrollProgress}%` }} aria-hidden="true" />

      <div className="announcement">
        <span className="announcement-pill">MAURANIPUR · JHANSI</span>
        <i></i>
        <span>Wedding &amp; event decoration, for every budget.</span>
        <i></i>
        <a href="tel:+918423848321" className="announcement-link">ENQUIRE: +91 84238 48321</a>
      </div>

      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <a href="#home" className="brand" aria-label="Piyush Event and Decoration home">
          <img src={logoFull} alt="Piyush Event & Decoration" className="brand-logo" />
        </a>
        <button
          className="menu-toggle"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          {['Home', 'About', 'Services', 'Gallery', 'Packages', 'Contact'].map(x => (
            <a key={x} href={`#${x.toLowerCase()}`} onClick={() => setMenuOpen(false)}>
              {x}
            </a>
          ))}
          <WhatsAppLink className="nav-cta" message="Hello! I'd like to enquire about event decoration.">
            Let's Talk <Arrow diagonal />
          </WhatsAppLink>
        </nav>
      </header>

      <main>
        <section
          className="hero"
          id="home"
          style={{
            backgroundImage: `linear-gradient(90deg, rgba(26,26,26,.88) 0%, rgba(26,26,26,.65) 50%, rgba(26,26,26,.22) 100%), url(${photos.hero})`
          }}
        >
          <div className="hero-content hero-entrance">
            <div className="eyebrow light">
              <span /> MAURANIPUR · JHANSI · UTTAR PRADESH <span />
            </div>
            <h1>
              Wedding &amp; event decoration<br />
              in <em>Mauranipur &amp; Jhansi.</em>
            </h1>
            <p>
              Mandap, stage, reception, haldi, mehndi, birthday and anniversary decoration —
              designed for your venue, built by our own team and priced for your budget.
            </p>
            <div className="hero-actions">
              <a className="btn btn-gold" href="#gallery">
                See our setups <Arrow diagonal />
              </a>
              <WhatsAppLink className="btn btn-outline" message="Hello! I'd like a decoration quote for my function in Mauranipur or Jhansi.">
                Get a quote on WhatsApp <Arrow diagonal />
              </WhatsAppLink>
            </div>
            <div className="hero-foot">
              <span>MANDAP · STAGE · HALDI · RECEPTION · BIRTHDAY</span>
              <span>MAURANIPUR · JHANSI</span>
            </div>
          </div>
          <div className="hero-stamp hero-entrance">
            <span>YOUR DAY</span>
            <b>♡</b>
            <span>YOUR WAY</span>
          </div>
        </section>

        <section className="intro section-pad" id="about">
          <div className="intro-image reveal reveal-left">
            <img src={photos.mandap} alt="Wedding mandap decorated with flowers, drapes and lighting" />
            <div className="image-note">
              <span>THE LITTLE DETAILS</span>
              <b>Make the<br />biggest memories.</b>
            </div>
          </div>
          <div className="intro-copy reveal reveal-right">
            <div className="eyebrow">
              <span /> WHO WE ARE
            </div>
            <h2>
              A decoration team<br />
              from <em>Mauranipur.</em>
            </h2>
            <p className="lead">
              Piyush Event & Decoration is a wedding and event decoration service based in Mauranipur, Uttar Pradesh, working across Jhansi.
            </p>
            <p>
              We do one job: making the place where your celebration happens feel right. Mandaps, stages, entrances, seating and photo corners are planned around your rituals, your colours and the budget you actually have — from a haldi corner at home to a full wedding at a Jhansi banquet hall.
            </p>
            <p>
              We are decorators, not an event management agency. That focus is why quotes stay clear and the setup gets our full attention.
            </p>
            <a className="text-link" href="#services">
              See what we decorate <Arrow diagonal />
            </a>
            <div className="intro-sign">
              <span>PIYUSH EVENT & DECORATION</span>
              <b>Wedding &amp; event decoration · Mauranipur &amp; Jhansi</b>
            </div>
          </div>
        </section>

        <section className="services section-pad" id="services">
          <div className="section-heading reveal">
            <div>
              <div className="eyebrow">
                <span /> WHAT WE DECORATE
              </div>
              <h2>
                Decoration for<br />
                <em>every function.</em>
              </h2>
            </div>
            <p>
              The setups we build most often in Mauranipur and Jhansi. Each one is designed around your venue rather than copied from a catalogue, and each can be scaled to the budget you have.
            </p>
          </div>
          <div className="service-grid stagger-grid">
            {services.map((service, i) => (
              <article className="service-card reveal" key={service.name}>
                <div className="service-photo">
                  <img src={service.img} alt={service.alt} loading="lazy" />
                  <span className="service-number">0{i + 1}</span>
                  <span className="service-icon">{service.icon}</span>
                </div>
                <div className="service-info">
                  <h3>{service.name}</h3>
                  <p>{service.desc}</p>
                  <WhatsAppLink
                    className="mini-link"
                    message={`Hello! I'd like a quote for ${service.name.toLowerCase()} in Mauranipur or Jhansi.`}
                  >
                    Enquire <Arrow diagonal />
                  </WhatsAppLink>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="quote-band reveal">
          <div className="quote-ornament">✳</div>
          <p>
            “Every celebration has a budget.<br />
            <em>None of them should look like one.”</em>
          </p>
          <span>PIYUSH EVENT & DECORATION</span>
        </section>

        <section className="gallery-section section-pad" id="gallery">
          <div className="section-heading gallery-heading reveal">
            <div>
              <div className="eyebrow">
                <span /> STYLE IDEAS
              </div>
              <h2>
                Setups we can<br />
                <em>build for you.</em>
              </h2>
            </div>
            <p>
              The styles we work in — mandap, stage, haldi, reception and celebration setups. Send us a photo you like and we will tell you how close we can get within your budget.
            </p>
          </div>
          <div className="filters reveal" role="group" aria-label="Filter gallery">
            {filters.map(f => (
              <button
                key={f}
                className={activeFilter === f ? 'filter active' : 'filter'}
                onClick={() => setActiveFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="gallery-grid stagger-grid">
            {visibleGallery.map(item => (
              <button
                key={item.title}
                className={`gallery-item ${item.size || ''} reveal`}
                onClick={() => setActivePhoto(item)}
                aria-label={`View ${item.title}`}
              >
                <img src={item.img} alt={item.alt} loading="lazy" />
                <span className="gallery-overlay">
                  <small>{item.type}</small>
                  <b>{item.title}</b>
                  <i>↗</i>
                </span>
              </button>
            ))}
          </div>
          <div className="gallery-bottom reveal">
            <span>SEEN SOMETHING YOU LIKE? SEND US THE PHOTO.</span>
            <WhatsAppLink
              className="text-link"
              message="Hello! I'd like to discuss a custom event decoration setup."
            >
              Plan your celebration <Arrow diagonal />
            </WhatsAppLink>
          </div>
        </section>

        <section className="why section-pad">
          <div className="why-image reveal reveal-left">
            <img src={photos.stage} alt="Wedding stage with floral arrangements and warm lighting" loading="lazy" />
            <div className="why-image-caption">A THOUGHTFUL TOUCH, IN EVERY CORNER.</div>
          </div>
          <div className="why-copy reveal reveal-right">
            <div className="eyebrow light">
              <span /> HOW WE WORK
            </div>
            <h2>
              Decoration only.<br />
              <em>Done properly.</em>
            </h2>
            <p>
              We would rather decorate well than do everything. Here is what that means when you book us.
            </p>
            <div className="promise-list">
              <div>
                <b>01</b>
                <span>
                  <strong>Your budget comes first</strong>
                  <small>Tell us the range you can spend and we design to it, not around it.</small>
                </span>
              </div>
              <div>
                <b>02</b>
                <span>
                  <strong>Planned for the actual venue</strong>
                  <small>Ceiling height, entry width and power supply change the plan.</small>
                </span>
              </div>
              <div>
                <b>03</b>
                <span>
                  <strong>Set up and cleared by our team</strong>
                  <small>We install before the function and remove everything afterwards.</small>
                </span>
              </div>
              <div>
                <b>04</b>
                <span>
                  <strong>One person to talk to</strong>
                  <small>You deal with the owner directly, from the quote to the final setup.</small>
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="packages section-pad" id="packages">
          <div className="center-heading reveal">
            <div className="eyebrow">
              <span /> BUDGETS &amp; PACKAGES <span />
            </div>
            <h2>
              Decoration that fits<br />
              <em>your budget.</em>
            </h2>
            <p>
              We decorate single home functions and full weddings. These three starting points cover most enquiries — every quote is built around your venue, dates and list of functions.
            </p>
          </div>
          <div className="package-grid stagger-grid">
            <article className="package-card reveal">
              <span className="package-kicker">01 / SINGLE FUNCTION</span>
              <h3>
                Basic<br />
                <em>Celebration</em>
              </h3>
              <p>One function, decorated properly — a haldi, birthday, engagement or small family celebration.</p>
              <ul>
                <li>Backdrop or photo-corner styling</li>
                <li>Floral and fabric work in your colours</li>
                <li>Basic lighting and seating decor</li>
              </ul>
              <WhatsAppLink
                className="package-link"
                message="Hello! I'd like a quote for a single-function decoration in Mauranipur or Jhansi."
              >
                <span>Ask for a quote</span> <Arrow diagonal />
              </WhatsAppLink>
            </article>

            <article className="package-card featured reveal">
              <span className="package-ribbon">FULL WEDDING</span>
              <span className="package-kicker">02 / WEDDING</span>
              <h3>
                Wedding<br />
                <em>Decoration</em>
              </h3>
              <p>Several functions dressed as one consistent look, from haldi through to the reception.</p>
              <ul>
                <li>Mandap or wedding stage decoration</li>
                <li>Entrance, walkway and welcome signage</li>
                <li>Haldi, mehndi or reception add-ons</li>
                <li>Guest seating and photo-corner styling</li>
              </ul>
              <WhatsAppLink
                className="package-link"
                message="Hello! I'd like a quote for full wedding decoration in Mauranipur or Jhansi."
              >
                <span>Ask for a quote</span> <Arrow diagonal />
              </WhatsAppLink>
            </article>

            <article className="package-card reveal">
              <span className="package-kicker">03 / LARGE VENUES</span>
              <h3>
                Royal Wedding<br />
                <em>Experience</em>
              </h3>
              <p>For grand venues and multi-day weddings where the decoration is the centrepiece.</p>
              <ul>
                <li>Custom design plan for each function</li>
                <li>Statement mandap or chandelier stage</li>
                <li>Venue-wide lighting and floral canopies</li>
                <li>On-site coordination through the function</li>
              </ul>
              <WhatsAppLink
                className="package-link"
                message="Hello! I'd like a quote for grand wedding decoration in Mauranipur or Jhansi."
              >
                <span>Ask for a quote</span> <Arrow diagonal />
              </WhatsAppLink>
            </article>
          </div>
          <p className="package-note reveal">
            Quotes are based on your venue, dates, number of functions and design — there is no fixed price list.
            Share your budget and we will tell you honestly what is possible.
          </p>
        </section>

        <section className="areas section-pad" id="areas">
          <div className="section-heading reveal">
            <div>
              <div className="eyebrow">
                <span /> WHERE WE WORK
              </div>
              <h2>
                Decorating in<br />
                <em>Mauranipur &amp; Jhansi.</em>
              </h2>
            </div>
            <p>
              We are based in Mauranipur, in Jhansi district, and decorate functions across both.
              The venue decides what can be built, so tell us where the function is and we will
              confirm coverage before quoting.
            </p>
          </div>
          <div className="area-grid stagger-grid">
            <article className="area-card reveal">
              <span className="area-kicker">MAURANIPUR</span>
              <h3>Mauranipur &amp; nearby villages</h3>
              <p>
                Home functions, community halls, temple premises and local banquet venues — the
                area we know best, and the one we can reach quickly for setup and last-minute changes.
              </p>
              <ul>
                <li>Wedding, mandap and stage decoration</li>
                <li>Haldi, mehndi and birthday setups at home</li>
                <li>Single-function decoration on a small budget</li>
              </ul>
              <WhatsAppLink
                className="mini-link"
                message="Hello! I'm planning a function in Mauranipur and would like a decoration quote."
              >
                Get a Mauranipur quote <Arrow diagonal />
              </WhatsAppLink>
            </article>
            <article className="area-card reveal">
              <span className="area-kicker">JHANSI</span>
              <h3>Jhansi city</h3>
              <p>
                Banquet halls, farmhouses, hotels and residential venues across Jhansi — including
                multi-function weddings where every function is decorated to match the others.
              </p>
              <ul>
                <li>Full wedding and reception decoration</li>
                <li>Engagement and reception stage setups</li>
                <li>Venue-wide lighting and floral work</li>
              </ul>
              <WhatsAppLink
                className="mini-link"
                message="Hello! I'm planning a function in Jhansi and would like a decoration quote."
              >
                Get a Jhansi quote <Arrow diagonal />
              </WhatsAppLink>
            </article>
          </div>
          <p className="areas-note reveal">
            Outside Mauranipur and Jhansi? Send the venue location — if it is within reachable
            distance we will say so, and if it is not, we will tell you straight.
          </p>
        </section>

        <section className="faq section-pad" id="faq">
          <div className="center-heading reveal">
            <div className="eyebrow">
              <span /> BEFORE YOU ENQUIRE <span />
            </div>
            <h2>
              Questions we get<br />
              <em>most often.</em>
            </h2>
          </div>
          <div className="faq-list">
            {faqs.map(item => (
              <details className="faq-item reveal" key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
          <p className="faq-note reveal">
            Still unsure? <a className="text-link" href="#contact">Send your event details</a> and you
            will get an answer from the owner, not a call centre.
          </p>
        </section>

        <section className="contact section-pad" id="contact">
          <div className="contact-left reveal reveal-left">
            <div className="eyebrow light">
              <span /> LET'S PLAN YOUR DECORATION
            </div>
            <h2>
              Have a date<br />
              in <em>mind?</em>
            </h2>
            <p>
              Share the function, the date and the venue in Mauranipur or Jhansi. You will get a clear
              quote that lists what is included — before you commit to anything.
            </p>
            <div className="contact-details">
              <span>CALL OR WHATSAPP DIRECTLY</span>
              <a href="tel:+918423848321">
                +91 84238 48321 <Arrow diagonal />
              </a>
              <span>BASED IN MAURANIPUR · DECORATING IN JHANSI &amp; NEARBY AREAS</span>
              <span>FAST RESPONSE · DIRECT OWNER COMMUNICATION</span>
            </div>
            <WhatsAppLink
              className="btn btn-gold"
              message="Hello Piyush Event & Decoration! I'd like to discuss an event enquiry."
            >
              Chat with us on WhatsApp <Arrow diagonal />
            </WhatsAppLink>
          </div>

          <form className="contact-form reveal reveal-right" onSubmit={submitEnquiry}>
            <div className="form-heading">
              <span>GET IN TOUCH</span>
              <h3>Start a conversation</h3>
              <p>Share your event basics and we'll reply right away.</p>
            </div>
            <label>
              Your Name *
              <input
                name="name"
                value={form.name}
                onChange={update}
                placeholder="How should we address you?"
                autoComplete="name"
                required
              />
            </label>
            <div className="form-row">
              <label>
                Event Type *
                <select name="event" value={form.event} onChange={update} required>
                  <option value="">Select event type</option>
                  {[
                    'Wedding Decoration',
                    'Mandap & Wedding Stage',
                    'Engagement',
                    'Reception',
                    'Haldi',
                    'Mehndi',
                    'Birthday Decoration',
                    'Anniversary',
                    'Other Family Function'
                  ].map(v => (
                    <option key={v} value={v}>
                      {v}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Event Date
                <input name="date" type="date" value={form.date} onChange={update} />
              </label>
            </div>
            <label>
              Event Location / Venue *
              <input
                name="location"
                value={form.location}
                onChange={update}
                placeholder="Venue or city — e.g. Mauranipur, Jhansi"
                required
              />
            </label>
            <label>
              Tell us about your ideas
              <textarea
                name="message"
                value={form.message}
                onChange={update}
                rows="3"
                placeholder="Preferred colours, theme, estimated guest count or special requests..."
              />
            </label>
            {formError && (
              <p className="form-error" role="alert">
                {formError}
              </p>
            )}
            <button className="btn btn-dark" type="submit">
              Send Enquiry on WhatsApp <Arrow diagonal />
            </button>
            <small className="privacy-note">
              Clicking send opens WhatsApp with your pre-filled inquiry. No data is stored on third-party servers.
            </small>
          </form>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-top">
          <a href="#home" className="brand footer-brand" aria-label="Piyush Event and Decoration home">
            <img src={logoIcon} alt="" aria-hidden="true" className="brand-icon" />
            <span className="brand-name">
              PIYUSH
              <small>EVENT &amp; DECORATION</small>
            </span>
          </a>
          <p>
            Wedding &amp; event decoration<br />
            across Mauranipur &amp; Jhansi.
          </p>
          <a href="#home" className="back-top">
            BACK TO TOP ↑
          </a>
        </div>
        <nav className="footer-nav" aria-label="Footer navigation">
          <a href="#services">Wedding &amp; mandap decoration</a>
          <a href="#gallery">Style ideas</a>
          <a href="#packages">Budgets &amp; packages</a>
          <a href="#areas">Mauranipur &amp; Jhansi</a>
          <a href="#faq">FAQs</a>
          <a href="#contact">Enquire</a>
        </nav>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} PIYUSH EVENT & DECORATION</span>
          <span>MAURANIPUR, JHANSI DISTRICT · UTTAR PRADESH</span>
          <a href="tel:+918423848321">+91 84238 48321 ↗</a>
          <a href={WA} target="_blank" rel="noreferrer">
            WHATSAPP ↗
          </a>
        </div>
      </footer>

      {/* Modern WhatsApp Floating Action Button */}
      <a
        className="floating-wa"
        href={WA}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp with Piyush Event & Decoration"
        title="Chat on WhatsApp"
      >
        <span className="wa-pulse" aria-hidden="true" />
        <WhatsAppIcon size={32} />
      </a>

      {activePhoto && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setActivePhoto(null)}
        >
          <button className="lightbox-close" onClick={() => setActivePhoto(null)} aria-label="Close image">
            ×
          </button>
          <img src={activePhoto.img} alt={activePhoto.alt} onClick={e => e.stopPropagation()} />
          <div className="lightbox-caption">
            <span>{activePhoto.type}</span>
            <b>{activePhoto.title}</b>
          </div>
        </div>
      )}
    </>
  );
}
