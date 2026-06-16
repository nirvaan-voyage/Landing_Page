import { useEffect, useRef } from "react";

// ── CSS Variables & Global Styles ──
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap');

  *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }

  :root {
    --black: #111111;
    --blue-brand: #5B7FA6;
    --blue-dark: #3A5A7C;
    --blue-mid: #7B9DBF;
    --blue-light: #B8CEDD;
    --blue-pale: #EAF0F6;
    --gray-dark: #444444;
    --gray-mid: #888888;
    --gray-light: #BBBBBB;
    --gray-border: #E2E0DA;
    --amber: #BA7517;
    --white: #ffffff;
  }

  html { scroll-behavior: smooth; }
  body { font-family: 'DM Sans', sans-serif; color: var(--black); background: #fff; overflow-x: hidden; }

  /* ── NAV ── */
  .nv-nav {
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 56px; height: 72px;
    position: fixed; top: 0; left: 0; right: 0; z-index: 200;
    background: rgba(255,255,255,0.92);
    backdrop-filter: blur(12px);
    border-bottom: 0.5px solid rgba(226,224,218,0.6);
    transition: background 0.3s;
  }
  .nv-nav-left { display: flex; align-items: center; gap: 10px; }
  .nv-nav-wordmark {
    font-family: 'Cormorant Garamond', serif;
    font-size: 26px; font-weight: 500; letter-spacing: 0.16em; color: var(--blue-dark);
  }
  .nv-nav-link { font-size: 13px; color: var(--gray-mid); text-decoration: none; letter-spacing: 0.04em; }

  /* ── HERO VIDEO ── */
  .nv-hero-video {
    position: relative; height: 100vh; overflow: hidden;
    display: flex; align-items: center; justify-content: center;
  }
  .nv-hero-video-bg {
    position: absolute; inset: 0; width: 100%; height: 100%;
    object-fit: cover; z-index: 0;
  }
  .nv-hero-video-overlay {
    position: absolute; inset: 0; z-index: 1;
    background: linear-gradient(to bottom, rgba(20,35,55,0.45) 0%, rgba(20,35,55,0.62) 60%, rgba(10,20,35,0.85) 100%);
  }
  .nv-hero-video-content {
    position: relative; z-index: 2; text-align: center; color: #fff; padding: 0 24px;
  }
  .nv-hero-eyebrow {
    font-size: 11px; letter-spacing: 0.22em; text-transform: uppercase;
    color: var(--blue-light); margin-bottom: 1.4rem; opacity: 0.9;
  }
  .nv-hero-headline {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(52px, 7vw, 88px);
    font-weight: 300; line-height: 1.05; letter-spacing: -0.01em; color: #fff;
    margin-bottom: 0.6rem;
  }
  .nv-hero-headline em { font-style: italic; color: var(--blue-light); }
  .nv-hero-tagline {
    font-family: 'Cormorant Garamond', serif;
    font-size: 20px; font-style: italic; font-weight: 300;
    color: rgba(255,255,255,0.7); margin-bottom: 2rem; letter-spacing: 0.06em;
  }
  .nv-hero-sub {
    font-size: 15px; color: rgba(255,255,255,0.75); font-weight: 300;
    line-height: 1.7; max-width: 480px; margin: 0 auto 2.5rem;
  }
  .nv-hero-btns { display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; }

  .nv-btn-primary {
    padding: 14px 32px; background: var(--blue-brand); color: #fff;
    border: none; border-radius: 8px; font-family: 'DM Sans', sans-serif;
    font-size: 14px; font-weight: 500; cursor: pointer; text-decoration: none;
    transition: background 0.2s, transform 0.15s;
    display: inline-flex; align-items: center; gap: 8px;
  }
  .nv-btn-primary:hover { background: var(--blue-dark); transform: translateY(-1px); }
  .nv-btn-outline {
    padding: 14px 32px; background: transparent; color: #fff;
    border: 1px solid rgba(255,255,255,0.5); border-radius: 8px;
    font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 400;
    cursor: pointer; text-decoration: none; transition: border-color 0.2s, background 0.2s;
    display: inline-flex; align-items: center; gap: 8px;
  }
  .nv-btn-outline:hover { border-color: #fff; background: rgba(255,255,255,0.1); }
  .nv-btn-outline svg, .nv-btn-primary svg { width: 16px; height: 16px; fill: currentColor; flex-shrink: 0; }

  .nv-scroll-hint {
    position: absolute; bottom: 36px; left: 50%; transform: translateX(-50%);
    z-index: 2; color: rgba(255,255,255,0.5); font-size: 12px;
    letter-spacing: 0.1em; text-transform: uppercase;
    display: flex; flex-direction: column; align-items: center; gap: 8px;
  }
  .nv-scroll-line {
    width: 1px; height: 40px;
    background: linear-gradient(to bottom, rgba(255,255,255,0.5), transparent);
    animation: scrollpulse 2s ease-in-out infinite;
  }
  @keyframes scrollpulse { 0%,100% { opacity:0.4; } 50% { opacity:1; } }

  /* ── TRUST BAR ── */
  .nv-trust-bar {
    background: var(--blue-pale); padding: 20px 56px;
    display: flex; align-items: center; justify-content: center; gap: 48px;
    border-bottom: 0.5px solid var(--gray-border);
    flex-wrap: wrap;
  }
  .nv-trust-item {
    display: flex; align-items: center; gap: 10px;
    font-size: 13px; color: var(--blue-dark); font-weight: 400;
  }
  .nv-trust-item strong { font-size: 20px; font-family: 'Cormorant Garamond', serif; font-weight: 500; }

  /* ── FEATURES ── */
  .nv-features-section { padding: 100px 56px; background: #fff; }
  .nv-section-label {
    font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase;
    color: var(--blue-mid); margin-bottom: 12px; text-align: center;
  }
  .nv-section-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(32px, 4vw, 48px); font-weight: 300;
    text-align: center; color: var(--black); margin-bottom: 16px;
    line-height: 1.15;
  }
  .nv-section-title em { font-style: italic; color: var(--blue-brand); }
  .nv-section-sub {
    text-align: center; font-size: 15px; color: var(--gray-dark);
    font-weight: 300; max-width: 520px; margin: 0 auto 64px; line-height: 1.7;
  }
  .nv-features-grid {
    display: grid; grid-template-columns: repeat(2, 1fr);
    gap: 24px; max-width: 1100px; margin: 0 auto;
  }
  .nv-feature-card {
    padding: 40px 40px 36px;
    border: 0.5px solid var(--gray-border);
    border-radius: 16px; background: #fff;
    transition: transform 0.25s, box-shadow 0.25s, border-color 0.25s;
    opacity: 0; transform: translateY(24px);
  }
  .nv-feature-card.visible { opacity: 1; transform: translateY(0); transition: opacity 0.6s ease, transform 0.6s ease; }
  .nv-feature-card:nth-child(2) { transition-delay: 0.1s; }
  .nv-feature-card:nth-child(3) { transition-delay: 0.2s; }
  .nv-feature-card:nth-child(4) { transition-delay: 0.3s; }
  .nv-feature-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 16px 40px rgba(91,127,166,0.12);
    border-color: var(--blue-light);
  }
  .nv-feature-icon {
    width: 48px; height: 48px; background: var(--blue-pale);
    border-radius: 12px; display: flex; align-items: center; justify-content: center;
    margin-bottom: 20px;
  }
  .nv-feature-icon svg { width: 24px; height: 24px; stroke: var(--blue-dark); fill: none; stroke-width: 1.5; }
  .nv-feat-num { font-size: 11px; letter-spacing: 0.12em; color: var(--blue-mid); margin-bottom: 8px; }
  .nv-feat-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 24px; font-weight: 400; margin-bottom: 10px; color: var(--black);
  }
  .nv-feat-desc { font-size: 14px; color: var(--gray-dark); line-height: 1.72; font-weight: 300; }

  /* ── VIDEO STRIP ── */
  .nv-video-strip {
    display: grid; grid-template-columns: 1fr 1fr 1fr;
    height: 420px; overflow: hidden; width: 100%; gap: 0;
  }
  .nv-video-cell { position: relative; overflow: hidden; width: 100%; height: 100%; }
  .nv-video-cell img {
    width: 100%; height: 100%; object-fit: cover; display: block;
    filter: brightness(0.72);
    transition: filter 0.4s ease, transform 0.6s ease;
  }
  .nv-video-cell:hover img { filter: brightness(0.9); transform: scale(1.05); }
  .nv-video-cell-label {
    position: absolute; bottom: 24px; left: 24px; z-index: 2;
    color: #fff; font-family: 'Cormorant Garamond', serif;
    font-size: 20px; font-weight: 300; letter-spacing: 0.04em;
  }
  .nv-video-cell-label span {
    display: block; font-family: 'DM Sans', sans-serif;
    font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase;
    color: rgba(255,255,255,0.7); margin-bottom: 4px;
  }

  /* ── REVIEWS ── */
  .nv-reviews-section { padding: 80px 0; background: var(--blue-pale); overflow: hidden; }
  .nv-reviews-section .nv-section-label,
  .nv-reviews-section .nv-section-title { padding: 0 56px; text-align: left; }
  .nv-reviews-section .nv-section-title { margin-bottom: 40px; font-size: 36px; }
  .nv-reviews-track-wrap { overflow: hidden; margin-top: 8px; }
  .nv-reviews-track {
    display: flex; gap: 20px; width: max-content;
    animation: marquee 40s linear infinite; padding: 8px 56px;
  }
  .nv-reviews-track:hover { animation-play-state: paused; }
  @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
  .nv-review-card {
    flex-shrink: 0; width: 300px; padding: 24px 26px;
    border: 0.5px solid var(--blue-light); border-radius: 14px; background: #fff;
    box-shadow: 0 4px 16px rgba(91,127,166,0.07);
  }
  .nv-review-stars { font-size: 13px; letter-spacing: 3px; color: var(--amber); margin-bottom: 12px; }
  .nv-review-text {
    font-family: 'Cormorant Garamond', serif; font-size: 17px;
    font-style: italic; font-weight: 300; color: var(--gray-dark);
    line-height: 1.6; margin-bottom: 16px;
  }
  .nv-review-author { font-size: 12px; color: var(--gray-light); }

  /* ── CTA BANNER ── */
  .nv-cta-banner {
    position: relative; overflow: hidden;
    padding: 100px 56px; text-align: center;
    background: linear-gradient(135deg, #2C4A6A 0%, #3A5A7C 50%, #5B7FA6 100%);
  }
  .nv-cta-banner h2 {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(36px, 5vw, 60px); font-weight: 300; color: #fff;
    line-height: 1.1; margin-bottom: 1rem;
  }
  .nv-cta-banner h2 em { font-style: italic; color: var(--blue-light); }
  .nv-cta-banner p {
    font-size: 15px; color: rgba(255,255,255,0.72);
    font-weight: 300; max-width: 440px; margin: 0 auto 2.5rem; line-height: 1.7;
  }
  .nv-cta-btns { display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; }
  .nv-btn-white {
    padding: 14px 32px; background: #fff; color: var(--blue-dark);
    border: none; border-radius: 8px; font-family: 'DM Sans', sans-serif;
    font-size: 14px; font-weight: 500; cursor: pointer; text-decoration: none;
    display: inline-flex; align-items: center; gap: 8px;
    transition: background 0.2s, transform 0.15s;
  }
  .nv-btn-white svg { width: 16px; height: 16px; fill: var(--blue-dark); }
  .nv-btn-white:hover { background: var(--blue-pale); transform: translateY(-1px); }
  .nv-btn-outline-white {
    padding: 14px 32px; background: transparent; color: #fff;
    border: 1px solid rgba(255,255,255,0.45); border-radius: 8px;
    font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 400;
    cursor: pointer; text-decoration: none; display: inline-flex; align-items: center; gap: 8px;
    transition: border-color 0.2s, background 0.2s;
  }
  .nv-btn-outline-white svg { width: 16px; height: 16px; fill: #fff; }
  .nv-btn-outline-white:hover { border-color: #fff; background: rgba(255,255,255,0.1); }

  /* ── FOOTER ── */
  .nv-footer {
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 56px; height: 64px; border-top: 0.5px solid var(--gray-border);
  }
  .nv-footer p { font-size: 12px; color: var(--gray-light); }
  .nv-footer-links { display: flex; gap: 24px; }
  .nv-footer-links a {
    font-size: 12px; color: var(--gray-light); text-decoration: none;
    transition: color 0.15s;
  }
  .nv-footer-links a:hover { color: var(--blue-brand); }

  @media (max-width: 768px) {
    .nv-nav { padding: 0 24px; }
    .nv-features-section { padding: 60px 24px; }
    .nv-features-grid { grid-template-columns: 1fr; }
    .nv-video-strip { grid-template-columns: 1fr; height: auto; }
    .nv-video-cell { height: 280px; }
    .nv-trust-bar { padding: 20px 24px; gap: 24px; }
    .nv-cta-banner { padding: 60px 24px; }
    .nv-footer { padding: 0 24px; flex-direction: column; height: auto; padding: 20px 24px; gap: 12px; }
  }
`;

// ── SVG Icons ──
const AppleIcon = () => (
  <svg viewBox="0 0 24 24">
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
  </svg>
);

const PlayIcon = () => (
  <svg viewBox="0 0 24 24">
    <path d="M3.18 23.76c.3.17.64.24.99.2l12.6-7.27-2.7-2.71-10.89 9.78zm-1.5-20.7C1.47 3.4 1.35 3.8 1.35 4.3v15.4c0 .5.12.9.33 1.24l.07.06 8.63-8.63v-.2L1.68 3.0l-.0.06zM20.46 10.37l-2.43-1.4-3.07 3.07 3.07 3.07 2.45-1.41c.7-.4.7-1.06-.02-1.46v.13zM4.17.24L16.77 7.5l-2.7 2.7L3.18.43C3.48-.07 3.87-.14 4.17.24z" />
  </svg>
);

// ── Data ──
const features = [
  {
    num: "01",
    title: "Personalised itineraries",
    desc: "Tell us your budget, travel dates, and what you love — adventure, culture, food, or relaxation. We build a day-by-day itinerary crafted just for you, not a copy-paste template.",
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M9 11l3 3L22 4" /><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Local guides, real recommendations",
    desc: "Our on-ground local experts across India share the spots only they know — the chai stall in Spiti, the rooftop in Jaipur, the silent beach in Gokarna. No paid placements, only genuine picks.",
    icon: (
      <svg viewBox="0 0 24 24">
        <circle cx="12" cy="8" r="4" /><path d="M6 20v-2a6 6 0 0112 0v2" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Hotels, restaurants & beyond",
    desc: "Browse hundreds of options — from heritage havelis to budget hostels, Michelin-worthy thalis to hole-in-the-wall finds. Filter by price, vibe, and distance. Book directly in the app.",
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" /><polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    num: "04",
    title: "All-in-one travel dashboard",
    desc: "Your flights, stays, restaurant bookings, local events, movies, and fun activities — all in one clean dashboard. No more juggling ten apps. Nirvaan is your single tab for the entire trip.",
    icon: (
      <svg viewBox="0 0 24 24">
        <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" />
      </svg>
    ),
  },
];

const destinations = [
  { label: "Explore", name: "Rajasthan", img: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=1200&q=80" },
  { label: "Discover", name: "Kerala", img: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=1200&q=80" },
  { label: "Wander", name: "The Himalayas", img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80" },
];

const reviews = [
  { stars: "★★★★★", text: '"Found a tiny chai stall in Spiti Valley that wasn\'t on any map. Nirvaan took me there."', author: "— Priya S., Bangalore" },
  { stars: "★★★★★", text: '"The Rajasthan itinerary was perfect. Every fort, every village — timed just right."', author: "— Aarav M., Delhi" },
  { stars: "★★★★☆", text: '"Finally an app that gets India travel. No generic tourist spots, actual local gems."', author: "— Sofia T., Mumbai" },
  { stars: "★★★★★", text: '"Solo trip to Coorg — fully planned on Nirvaan. Honestly the best week of my life."', author: "— Rohan K., Pune" },
  { stars: "★★★★★", text: '"Kerala backwaters trip was flawless. Every houseboat and stop was hand-picked perfectly."', author: "— Anjali & Dev, Chennai" },
  { stars: "★★★★☆", text: '"Go.Far. Stay.Zen. — they really mean it. The dashboard had everything in one place."', author: "— Meera R., Hyderabad" },
];

// ── Main Component ──
export default function LandingPage() {
  const cardRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        });
      },
      { threshold: 0.12 }
    );
    cardRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Duplicate reviews for seamless marquee loop
  const allReviews = [...reviews, ...reviews];

  return (
    <>
      <style>{styles}</style>

      {/* NAV */}
      <nav className="nv-nav">
        <div className="nv-nav-left">
          <span className="nv-nav-wordmark">Nirvaan</span>
        </div>
        <a href="#" className="nv-nav-link">For travellers</a>
      </nav>

      {/* HERO */}
      <section className="nv-hero-video">
        <video
          className="nv-hero-video-bg"
          autoPlay
          muted
          loop
          playsInline
          src="https://videos.pexels.com/video-files/1437396/1437396-uhd_2560_1440_24fps.mp4"
        />
        <div className="nv-hero-video-overlay" />
        <div className="nv-hero-video-content">
          <p className="nv-hero-eyebrow">Discover incredible India</p>
          <h1 className="nv-hero-headline">
            Find your<br /><em>perfect</em><br />escape.
          </h1>
          <p className="nv-hero-tagline">Go.Far. Stay.Zen.</p>
          <p className="nv-hero-sub">
            Personalised itineraries, local guides, and everything you need — from hotels to hidden dhabas — all in one place.
          </p>
          <div className="nv-hero-btns">
            <a href="#" className="nv-btn-primary">
              <AppleIcon /> App Store
            </a>
            <a href="#" className="nv-btn-outline">
              <PlayIcon /> Google Play
            </a>
          </div>
        </div>
        <div className="nv-scroll-hint">
          <div className="nv-scroll-line" />
          Scroll
        </div>
      </section>

      {/* TRUST BAR */}
      <div className="nv-trust-bar">
        <div className="nv-trust-item"><strong>50K+</strong> Trips Planned</div>
        <div className="nv-trust-item"><strong>1200+</strong> Indian Destinations</div>
        <div className="nv-trust-item"><strong>500+</strong> Local Guides</div>
        <div className="nv-trust-item"><strong>4.8★</strong> App Rating</div>
      </div>

      {/* FEATURES */}
      <section className="nv-features-section">
        <p className="nv-section-label">What we offer</p>
        <h2 className="nv-section-title">
          Everything you need to<br /><em>travel smarter</em>
        </h2>
        <p className="nv-section-sub">
          From your first search to your last sunset — Nirvaan handles it all so you can focus on the journey.
        </p>
        <div className="nv-features-grid">
          {features.map((f, i) => (
            <div
              key={i}
              className="nv-feature-card"
              ref={(el) => (cardRefs.current[i] = el)}
            >
              <div className="nv-feature-icon">{f.icon}</div>
              <p className="nv-feat-num">{f.num}</p>
              <h3 className="nv-feat-title">{f.title}</h3>
              <p className="nv-feat-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* DESTINATION STRIP */}
      <div className="nv-video-strip">
        {destinations.map((d, i) => (
          <div key={i} className="nv-video-cell">
            <img src={d.img} alt={d.name} />
            <div className="nv-video-cell-label">
              <span>{d.label}</span>
              {d.name}
            </div>
          </div>
        ))}
      </div>

      {/* REVIEWS */}
      <section className="nv-reviews-section">
        <p className="nv-section-label">From our travellers</p>
        <h2 className="nv-section-title">Real trips. Real stories.</h2>
        <div className="nv-reviews-track-wrap">
          <div className="nv-reviews-track">
            {allReviews.map((r, i) => (
              <div key={i} className="nv-review-card">
                <div className="nv-review-stars">{r.stars}</div>
                <p className="nv-review-text">{r.text}</p>
                <span className="nv-review-author">{r.author}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="nv-cta-banner">
        <h2>Your next adventure<br /><em>starts here.</em></h2>
        <p>Download Nirvaan and start planning the trip you've always talked about.</p>
        <div className="nv-cta-btns">
          <a href="#" className="nv-btn-white">
            <AppleIcon /> App Store
          </a>
          <a href="#" className="nv-btn-outline-white">
            <PlayIcon /> Google Play
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="nv-footer">
        <p>© 2026 Nirvaan Travel</p>
        <div className="nv-footer-links">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">Contact</a>
        </div>
      </footer>
    </>
  );
}
