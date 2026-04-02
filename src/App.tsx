import { useState, useEffect, useRef, useCallback } from "react";
import uppertech from "./assets/uppertech.jpg";
const PLANS = ["Daily", "Weekly", "Monthly", "Outright"];

const PROPERTIES = [
  { id: 1, title: "Skyline Penthouse", location: "Victoria Island, Lagos", image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80", beds: 4, baths: 3, sqft: 3200, daily: 85000, weekly: 490000, monthly: 1800000, outright: 280000000, tag: "Premium" },
  { id: 2, title: "Garden Terrace Villa", location: "Lekki Phase 1, Lagos", image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80", beds: 5, baths: 4, sqft: 4100, daily: 120000, weekly: 700000, monthly: 2500000, outright: 420000000, tag: "Luxury" },
  { id: 3, title: "Urban Smart Studio", location: "Ikeja GRA, Lagos", image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80", beds: 1, baths: 1, sqft: 650, daily: 18000, weekly: 110000, monthly: 380000, outright: 45000000, tag: "Modern" },
  { id: 4, title: "Waterfront Duplex", location: "Banana Island, Lagos", image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80", beds: 6, baths: 5, sqft: 5800, daily: 200000, weekly: 1200000, monthly: 4200000, outright: 750000000, tag: "Exclusive" },
  { id: 5, title: "Executive Apartment", location: "Maitama, Abuja", image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80", beds: 3, baths: 2, sqft: 1800, daily: 45000, weekly: 260000, monthly: 950000, outright: 135000000, tag: "Prime" },
  { id: 6, title: "The Heritage Mansion", location: "Asokoro, Abuja", image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&q=80", beds: 7, baths: 6, sqft: 8200, daily: 350000, weekly: 2100000, monthly: 7500000, outright: 1200000000, tag: "Exclusive" },
];

const TESTIMONIALS = [
  { name: "Adaeze Okonkwo", role: "Property Investor", text: "Uppertech changed how I think about real estate. The flexible payment plans made buying my first investment property possible without financial stress.", avatar: "AO" },
  { name: "Emeka Nwachukwu", role: "Business Executive", text: "The daily rental option is perfect for my frequent Abuja trips. Premium properties at transparent rates - exactly what I needed.", avatar: "EN" },
  { name: "Fatima Al-Hassan", role: "Entrepreneur", text: "I started with a weekly plan to test a location for my business, then transitioned to outright purchase. The team made every step seamless.", avatar: "FA" },
];

const STATS = [
  { value: "2,400+", label: "Properties Listed" },
  { value: "48B+", label: "Transactions Closed" },
  { value: "12K+", label: "Happy Clients" },
  { value: "15", label: "Years Experience" },
];

type Property = typeof PROPERTIES[0];
type Plan = typeof PLANS[number];

function fmt(n: number): string {
  if (n >= 1_000_000_000) return `N${(n / 1_000_000_000).toFixed(1)}B`;
  if (n >= 1_000_000) return `N${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `N${(n / 1_000).toFixed(0)}K`;
  return `N${n}`;
}

function useFadeIn(threshold = 0.15): [React.RefObject<HTMLDivElement|null>, boolean] {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); obs.disconnect(); }
    }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function Navbar({ activeSection, onNav }: { activeSection: string; onNav: (s: string) => void }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  const links = ["Home", "Properties", "Plans", "About", "Contact"];
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      padding: "0 2rem",
      background: scrolled ? "rgba(10,14,23,0.96)" : "transparent",
      backdropFilter: scrolled ? "blur(18px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(212,175,55,0.15)" : "none",
      transition: "all 0.4s ease",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      height: "72px",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ width: 36, height: 36, background: "linear-gradient(135deg,#d4af37,#f5d060)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
         <img src={uppertech} alt="" style={{ width: 200, height: 50,marginLeft:100,borderRadius: 5, }}/>
        </div>
        
      </div>
      <div style={{ display: "flex", gap: 32, alignItems: "center" }}>
        {links.map(l => (
          <button key={l} onClick={() => onNav(l.toLowerCase())} style={{
            background: "none", border: "none", cursor: "pointer",
            color: activeSection === l.toLowerCase() ? "#d4af37" : "rgba(255,255,255,0.75)",
            fontFamily: "'DM Sans',sans-serif", fontSize: 14, fontWeight: 500,
            letterSpacing: 0.5, padding: "4px 0",
            borderBottom: activeSection === l.toLowerCase() ? "1.5px solid #d4af37" : "1.5px solid transparent",
            transition: "all 0.25s",
          }}>{l}</button>
        ))}
        <button onClick={() => onNav("contact")} style={{
          background: "linear-gradient(135deg,#d4af37,#b8962e)", border: "none", borderRadius: 6,
          color: "#0a0e17", fontFamily: "'DM Sans',sans-serif", fontSize: 13, fontWeight: 700,
          padding: "9px 22px", cursor: "pointer",
        }}>Book Viewing</button>
      </div>
    </nav>
  );
}

function Hero({ onNav }: { onNav: (s: string) => void }) {
  const [idx, setIdx] = useState(0);
  const [plan, setPlan] = useState("Monthly");
  const heroImages = [
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=85",
    "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1600&q=85",
    "https://images.unsplash.com/photo-1571939228382-b2f2b585ce15?w=1600&q=85",
  ];
  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % heroImages.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="home" style={{ position: "relative", height: "100vh", minHeight: 700, overflow: "hidden", display: "flex", alignItems: "center" }}>
      {heroImages.map((src, i) => (
        <div key={i} style={{
          position: "absolute", inset: 0,
          backgroundImage: `url(${src})`, backgroundSize: "cover", backgroundPosition: "center",
          opacity: i === idx ? 1 : 0, transition: "opacity 1.2s ease",
        }} />
      ))}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(10,14,23,0.88) 0%, rgba(10,14,23,0.55) 60%, rgba(10,14,23,0.3) 100%)" }} />
      <div style={{ position: "absolute", top: "15%", right: "8%", width: 1, height: "40%", background: "linear-gradient(to bottom, transparent, #d4af37, transparent)", opacity: 0.4 }} />

      <div style={{ position: "relative", zIndex: 2, padding: "0 2rem 0 max(2rem, calc(50vw - 560px))", maxWidth: 680 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 24 }}>
          <div style={{ width: 32, height: 1.5, background: "#d4af37" }} />
          <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: "#d4af37", letterSpacing: 3, textTransform: "uppercase", fontWeight: 600 }}>Nigeria's Premier Real Estate</span>
        </div>
        <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(3rem,6vw,5.5rem)", fontWeight: 700, color: "#fff", lineHeight: 1.1, margin: "0 0 24px" }}>
          Find Your<br />
          <span style={{ color: "#d4af37", fontStyle: "italic" }}>Dream Property</span>
        </h1>
        <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 18, color: "rgba(255,255,255,0.8)", lineHeight: 1.7, margin: "0 0 40px", maxWidth: 520 }}>
          Flexible ownership plans - pay daily, weekly, monthly, or outright. Premium properties across Nigeria's finest locations.
        </p>
        <div style={{ display: "flex", gap: 8, marginBottom: 32, flexWrap: "wrap" }}>
          {PLANS.map(p => (
            <button key={p} onClick={() => setPlan(p)} style={{
              padding: "10px 22px", borderRadius: 40, border: "1.5px solid",
              borderColor: plan === p ? "#d4af37" : "rgba(255,255,255,0.25)",
              background: plan === p ? "#d4af37" : "rgba(255,255,255,0.07)",
              color: plan === p ? "#0a0e17" : "#fff",
              fontFamily: "'DM Sans',sans-serif", fontSize: 13, fontWeight: 600,
              cursor: "pointer", transition: "all 0.25s",
            }}>{p}</button>
          ))}
        </div>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          <button onClick={() => onNav("properties")} style={{
            padding: "16px 36px", borderRadius: 8,
            background: "linear-gradient(135deg,#d4af37,#b8962e)", border: "none",
            color: "#0a0e17", fontFamily: "'DM Sans',sans-serif", fontSize: 15, fontWeight: 700,
            cursor: "pointer", boxShadow: "0 8px 32px rgba(212,175,55,0.35)",
          }}>Explore Properties</button>
          <button onClick={() => onNav("plans")} style={{
            padding: "16px 36px", borderRadius: 8,
            background: "rgba(255,255,255,0.08)", border: "1.5px solid rgba(255,255,255,0.3)",
            color: "#fff", fontFamily: "'DM Sans',sans-serif", fontSize: 15, fontWeight: 600,
            cursor: "pointer",
          }}>View Plans</button>
        </div>
      </div>

      <div style={{ position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 8, zIndex: 3 }}>
        {heroImages.map((_, i) => (
          <button key={i} onClick={() => setIdx(i)} style={{
            width: i === idx ? 28 : 8, height: 8, borderRadius: 4,
            background: i === idx ? "#d4af37" : "rgba(255,255,255,0.4)",
            border: "none", cursor: "pointer", transition: "all 0.3s", padding: 0,
          }} />
        ))}
      </div>
    </section>
  );
}

function Stats() {
  const [ref, visible] = useFadeIn();
  return (
    <section ref={ref} style={{ background: "#0a0e17", borderTop: "1px solid rgba(212,175,55,0.2)", borderBottom: "1px solid rgba(212,175,55,0.2)", padding: "48px 2rem" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 32 }}>
        {STATS.map((s, i) => (
          <div key={i} style={{ textAlign: "center", opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(20px)", transition: `all 0.6s ease ${i * 0.12}s` }}>
            <div style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 700, color: "#d4af37" }}>{s.value}</div>
            <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 14, color: "rgba(255,255,255,0.55)", letterSpacing: 1, textTransform: "uppercase", marginTop: 4 }}>{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function PropertyCard({ p, plan, delay = 0 }: { p: Property; plan: Plan; delay?: number }) {
  const [ref, visible] = useFadeIn();
  const [hovered, setHovered] = useState(false);
  const priceKey = plan.toLowerCase() as keyof Property;
  const suffix = plan === "Daily" ? "/day" : plan === "Weekly" ? "/week" : plan === "Monthly" ? "/mo" : " outright";
  return (
    <div ref={ref} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      style={{
        background: "#0f1521", borderRadius: 16, overflow: "hidden",
        border: `1px solid ${hovered ? "rgba(212,175,55,0.45)" : "rgba(255,255,255,0.07)"}`,
        transform: visible ? (hovered ? "translateY(-6px)" : "none") : "translateY(30px)",
        opacity: visible ? 1 : 0,
        transition: `all 0.5s ease ${delay}s`,
        boxShadow: hovered ? "0 24px 64px rgba(0,0,0,0.5)" : "none",
      }}>
      <div style={{ position: "relative", height: 220, overflow: "hidden" }}>
        <img src={p.image} alt={p.title} style={{ width: "100%", height: "100%", objectFit: "cover", transform: hovered ? "scale(1.06)" : "scale(1)", transition: "transform 0.6s ease" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(10,14,23,0.7) 0%, transparent 60%)" }} />
        <div style={{ position: "absolute", top: 14, right: 14, background: "rgba(212,175,55,0.9)", borderRadius: 20, padding: "4px 14px", fontFamily: "'DM Sans',sans-serif", fontSize: 11, fontWeight: 700, color: "#0a0e17", letterSpacing: 0.5, textTransform: "uppercase" }}>{p.tag}</div>
      </div>
      <div style={{ padding: "20px 20px 22px" }}>
        <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: 20, fontWeight: 700, color: "#fff", margin: "0 0 4px" }}>{p.title}</h3>
        <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: "rgba(255,255,255,0.45)", margin: "0 0 16px" }}>Location: {p.location}</p>
        <div style={{ display: "flex", gap: 16, marginBottom: 18 }}>
          {[{ v: `${p.beds} Beds` }, { v: `${p.baths} Baths` }, { v: `${p.sqft.toLocaleString()} sqft` }].map((x, i) => (
            <span key={i} style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: "rgba(255,255,255,0.55)" }}>{x.v}</span>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 11, color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 2 }}>{plan} Rate</div>
            <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 22, fontWeight: 700, color: "#d4af37" }}>
              {fmt(p[priceKey] as number)}
              <span style={{ fontSize: 12, fontWeight: 400, color: "rgba(255,255,255,0.4)", fontFamily: "'DM Sans',sans-serif" }}>{suffix}</span>
            </div>
          </div>
          <button style={{ background: "linear-gradient(135deg,#d4af37,#b8962e)", border: "none", borderRadius: 8, padding: "10px 20px", fontFamily: "'DM Sans',sans-serif", fontSize: 13, fontWeight: 700, color: "#0a0e17", cursor: "pointer" }}>View</button>
        </div>
      </div>
    </div>
  );
}

function Properties() {
  const [plan, setPlan] = useState<Plan>("Monthly");
  const [ref, visible] = useFadeIn(0.05);
  return (
    <section id="properties" style={{ background: "#070b14", padding: "100px 2rem" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div ref={ref} style={{ textAlign: "center", marginBottom: 60, opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(24px)", transition: "all 0.7s ease" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
            <div style={{ width: 24, height: 1, background: "#d4af37" }} />
            <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: "#d4af37", letterSpacing: 3, textTransform: "uppercase" }}>Our Portfolio</span>
            <div style={{ width: 24, height: 1, background: "#d4af37" }} />
          </div>
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(2rem,4vw,3.2rem)", fontWeight: 700, color: "#fff", margin: "0 0 16px" }}>Featured Properties</h2>
          <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 16, color: "rgba(255,255,255,0.55)", maxWidth: 480, margin: "0 auto 36px" }}>Browse our curated selection of premium properties available on your preferred payment schedule.</p>
          <div style={{ display: "inline-flex", background: "rgba(255,255,255,0.05)", borderRadius: 40, padding: 4, gap: 4, border: "1px solid rgba(255,255,255,0.08)" }}>
            {PLANS.map(p => (
              <button key={p} onClick={() => setPlan(p as Plan)} style={{
                padding: "10px 24px", borderRadius: 36, border: "none",
                background: plan === p ? "#d4af37" : "transparent",
                color: plan === p ? "#0a0e17" : "rgba(255,255,255,0.6)",
                fontFamily: "'DM Sans',sans-serif", fontSize: 13, fontWeight: 600,
                cursor: "pointer", transition: "all 0.25s",
              }}>{p}</button>
            ))}
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(320px,1fr))", gap: 28 }}>
          {PROPERTIES.map((p, i) => <PropertyCard key={p.id} p={p} plan={plan} delay={i * 0.07} />)}
        </div>
      </div>
    </section>
  );
}

function PlanCard({ pl, delay, parentVisible }: { pl: { name: string; icon: string; color: string; desc: string; features: string[]; best: boolean }; delay: number; parentVisible: boolean }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      style={{
        background: pl.best ? "linear-gradient(145deg,#1a1505,#120e02)" : "#0f1521",
        borderRadius: 16, padding: 28, position: "relative", overflow: "hidden",
        border: `1px solid ${pl.best ? "rgba(212,175,55,0.5)" : hovered ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.06)"}`,
        transform: parentVisible ? (hovered ? "translateY(-4px)" : "none") : "translateY(30px)",
        opacity: parentVisible ? 1 : 0,
        transition: `all 0.5s ease ${delay}s`,
        boxShadow: pl.best ? "0 0 60px rgba(212,175,55,0.12)" : "none",
      }}>
      {pl.best && (
        <div style={{ position: "absolute", top: 0, right: 0, background: "#d4af37", padding: "6px 18px 6px 24px", borderBottomLeftRadius: 12, fontFamily: "'DM Sans',sans-serif", fontSize: 11, fontWeight: 700, color: "#0a0e17", letterSpacing: 0.5 }}>POPULAR</div>
      )}
      <div style={{ fontSize: 32, marginBottom: 14 }}>{pl.icon}</div>
      <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: 24, fontWeight: 700, color: pl.color, margin: "0 0 12px" }}>{pl.name}</h3>
      <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 14, color: "rgba(255,255,255,0.55)", lineHeight: 1.65, margin: "0 0 24px" }}>{pl.desc}</p>
      <ul style={{ listStyle: "none", padding: 0, margin: "0 0 28px" }}>
        {pl.features.map((f, i) => (
          <li key={i} style={{ display: "flex", gap: 10, alignItems: "center", fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: "rgba(255,255,255,0.7)", marginBottom: 10 }}>
            <span style={{ width: 18, height: 18, borderRadius: "50%", background: `${pl.color}22`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, color: pl.color, flexShrink: 0 }}>&#10003;</span>
            {f}
          </li>
        ))}
      </ul>
      <button style={{
        width: "100%", padding: "13px", borderRadius: 8,
        background: pl.best ? "linear-gradient(135deg,#d4af37,#b8962e)" : "rgba(255,255,255,0.06)",
        border: pl.best ? "none" : `1px solid ${pl.color}44`,
        color: pl.best ? "#0a0e17" : pl.color,
        fontFamily: "'DM Sans',sans-serif", fontSize: 14, fontWeight: 700, cursor: "pointer",
      }}>Get Started</button>
    </div>
  );
}

function Plans() {
  const [ref, visible] = useFadeIn(0.05);
  const plans = [
    { name: "Daily",  color: "#e8935a", desc: "Perfect for short stays, business trips, or testing a neighborhood before committing.", features: ["24hr access & support", "Flexible check-in/out", "No long-term commitment", "All utilities included", "Furnished & ready"], best: false },
    { name: "Weekly",  color: "#5ab4e8", desc: "Ideal for extended visits, project-based work, or medium-term stays with competitive rates.", features: ["7-day rolling plan", "5% discount vs daily", "Priority customer service", "Free maintenance", "Partially furnished"], best: false },
    { name: "Monthly",  color: "#d4af37", desc: "Our most popular choice - reliable, cost-effective, with the comfort of a true home base.", features: ["Full month occupancy", "18% discount vs daily", "Dedicated property manager", "Customization allowed", "Flexible renewal"], best: true },
    { name: "Outright",  color: "#7be85a", desc: "Own it forever. Build equity, legacy, and wealth with Nigeria's best properties.", features: ["Full ownership transfer", "No recurring payments", "Title document included", "Legal processing support", "Lifetime warranty on structure"], best: false },
  ];
  return (
    <section id="plans" style={{ background: "#0a0e17", padding: "100px 2rem", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: "-20%", left: "-10%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(212,175,55,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div ref={ref} style={{ textAlign: "center", marginBottom: 64, opacity: visible ? 1 : 0, transition: "all 0.7s ease" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
            <div style={{ width: 24, height: 1, background: "#d4af37" }} />
            <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: "#d4af37", letterSpacing: 3, textTransform: "uppercase" }}>Flexible Ownership</span>
            <div style={{ width: 24, height: 1, background: "#d4af37" }} />
          </div>
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(2rem,4vw,3.2rem)", fontWeight: 700, color: "#fff", margin: 0 }}>Payment Plans</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))", gap: 24 }}>
          {plans.map((pl, i) => <PlanCard key={pl.name} pl={pl} delay={i * 0.1} parentVisible={visible} />)}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const [idx, setIdx] = useState(0);
  const [direction, setDirection] = useState(1);
  const [animating, setAnimating] = useState(false);
  const [ref, visible] = useFadeIn(0.1);

  const go = useCallback((d: number) => {
    if (animating) return;
    setDirection(d);
    setAnimating(true);
    setTimeout(() => {
      setIdx(i => (i + d + TESTIMONIALS.length) % TESTIMONIALS.length);
      setAnimating(false);
    }, 350);
  }, [animating]);

  useEffect(() => {
    const t = setInterval(() => go(1), 6000);
    return () => clearInterval(t);
  }, [go]);

  const t = TESTIMONIALS[idx];
  return (
    <section id="testimonials" style={{ background: "#070b14", padding: "100px 2rem" }}>
      <div style={{ maxWidth: 800, margin: "0 auto", textAlign: "center" }} ref={ref}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
          <div style={{ width: 24, height: 1, background: "#d4af37" }} />
          <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: "#d4af37", letterSpacing: 3, textTransform: "uppercase" }}>Client Stories</span>
          <div style={{ width: 24, height: 1, background: "#d4af37" }} />
        </div>
        <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(2rem,4vw,3.2rem)", fontWeight: 700, color: "#fff", margin: "0 0 56px" }}>What Our Clients Say</h2>
        <div style={{ opacity: visible ? 1 : 0, transition: "opacity 0.7s ease" }}>
          <div style={{
            background: "#0f1521", borderRadius: 20, padding: "48px 40px",
            border: "1px solid rgba(212,175,55,0.15)",
            opacity: animating ? 0 : 1,
            transform: animating ? `translateX(${direction > 0 ? -30 : 30}px)` : "none",
            transition: "all 0.35s ease",
          }}>
            <div style={{ fontSize: 48, color: "#d4af37", marginBottom: 24, lineHeight: 1, fontFamily: "serif" }}>"</div>
            <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 17, color: "rgba(255,255,255,0.8)", lineHeight: 1.75, margin: "0 0 32px", fontStyle: "italic" }}>{t.text}</p>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 14 }}>
              <div style={{ width: 48, height: 48, borderRadius: "50%", background: "linear-gradient(135deg,#d4af37,#b8962e)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 15, color: "#0a0e17" }}>{t.avatar}</div>
              <div style={{ textAlign: "left" }}>
                <div style={{ fontFamily: "'DM Sans',sans-serif", fontWeight: 600, color: "#fff", fontSize: 15 }}>{t.name}</div>
                <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: "rgba(255,255,255,0.45)" }}>{t.role}</div>
              </div>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 20, marginTop: 32 }}>
            <button onClick={() => go(-1)} style={{ width: 44, height: 44, borderRadius: "50%", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", color: "#fff", fontSize: 18, cursor: "pointer" }}>&#8592;</button>
            <div style={{ display: "flex", gap: 8 }}>
              {TESTIMONIALS.map((_, i) => (
                <button key={i} onClick={() => { setDirection(i > idx ? 1 : -1); setIdx(i); }} style={{ width: i === idx ? 24 : 8, height: 8, borderRadius: 4, background: i === idx ? "#d4af37" : "rgba(255,255,255,0.25)", border: "none", cursor: "pointer", transition: "all 0.3s", padding: 0 }} />
              ))}
            </div>
            <button onClick={() => go(1)} style={{ width: 44, height: 44, borderRadius: "50%", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", color: "#fff", fontSize: 18, cursor: "pointer" }}>&#8594;</button>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  const [ref, visible] = useFadeIn(0.1);
  return (
    <section id="about" style={{ background: "#0a0e17", padding: "100px 2rem" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
        <div ref={ref} style={{ opacity: visible ? 1 : 0, transform: visible ? "none" : "translateX(-30px)", transition: "all 0.8s ease" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
            <div style={{ width: 24, height: 1, background: "#d4af37" }} />
            <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: "#d4af37", letterSpacing: 3, textTransform: "uppercase" }}>Who We Are</span>
          </div>
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(2rem,3.5vw,3rem)", fontWeight: 700, color: "#fff", margin: "0 0 24px", lineHeight: 1.15 }}>Redefining Real Estate in Nigeria</h2>
          <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 16, color: "rgba(255,255,255,0.65)", lineHeight: 1.8, margin: "0 0 20px" }}>
            Uppertech Properties was founded on a singular belief: every Nigerian deserves access to exceptional real estate on their own terms. We pioneered flexible payment models that have since changed how thousands of Nigerians interact with property.
          </p>
          <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 16, color: "rgba(255,255,255,0.65)", lineHeight: 1.8, margin: "0 0 36px" }}>
            From daily payment plans to outright ownership, we structure every transaction around your life, not the other way around.
          </p>
          <div style={{ display: "flex", gap: 16 }}>
            {[{ v: "15+", l: "Years" }, { v: "6", l: "Cities" }, { v: "N48B", l: "Transacted" }].map((x, i) => (
              <div key={i} style={{ background: "rgba(212,175,55,0.07)", border: "1px solid rgba(212,175,55,0.2)", borderRadius: 12, padding: "20px 24px", textAlign: "center" }}>
                <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 26, fontWeight: 700, color: "#d4af37" }}>{x.v}</div>
                <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: "rgba(255,255,255,0.45)", letterSpacing: 1, textTransform: "uppercase", marginTop: 4 }}>{x.l}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ position: "relative", opacity: visible ? 1 : 0, transform: visible ? "none" : "translateX(30px)", transition: "all 0.8s ease 0.15s" }}>
          <div style={{ borderRadius: 20, overflow: "hidden", aspectRatio: "4/5" }}>
            <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=700&q=80" alt="About Uppertech" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
          <div style={{ position: "absolute", bottom: -20, left: -20, background: "#0a0e17", border: "1px solid rgba(212,175,55,0.3)", borderRadius: 16, padding: "20px 24px" }}>
            <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 28, fontWeight: 700, color: "#d4af37" }}>5 Stars</div>
            <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: "rgba(255,255,255,0.6)", marginTop: 2 }}>Rated by 12,000+ clients</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [ref, visible] = useFadeIn(0.1);
  const [form, setForm] = useState({ name: "", email: "", phone: "", plan: "Monthly", message: "" });
  const [sent, setSent] = useState(false);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };
  return (
    <section id="contact" style={{ background: "#070b14", padding: "100px 2rem" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80 }}>
        <div ref={ref} style={{ opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(24px)", transition: "all 0.7s ease" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
            <div style={{ width: 24, height: 1, background: "#d4af37" }} />
            <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: "#d4af37", letterSpacing: 3, textTransform: "uppercase" }}>Get In Touch</span>
          </div>
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(2rem,3.5vw,3rem)", fontWeight: 700, color: "#fff", margin: "0 0 24px", lineHeight: 1.15 }}>Start Your Property Journey</h2>
          <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 16, color: "rgba(255,255,255,0.6)", lineHeight: 1.8, margin: "0 0 40px" }}>Our property consultants are available 7 days a week to help you find the perfect property and payment plan.</p>
          {[{ label: "Call Us", v: "+234 800 123 4567" }, { label: "Email Us", v: "hello@uppertech.ng" }, { label: "Office", v: "27 Admiralty Way, Lekki, Lagos" }].map((c, i) => (
            <div key={i} style={{ display: "flex", gap: 16, alignItems: "flex-start", marginBottom: 24 }}>
              <div style={{ width: 44, height: 44, borderRadius: 10, background: "rgba(212,175,55,0.1)", border: "1px solid rgba(212,175,55,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>&#9679;</div>
              <div>
                <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: "rgba(255,255,255,0.4)", letterSpacing: 1, textTransform: "uppercase", marginBottom: 2 }}>{c.label}</div>
                <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 15, color: "#fff", fontWeight: 500 }}>{c.v}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(24px)", transition: "all 0.7s ease 0.15s" }}>
          <div style={{ background: "#0f1521", borderRadius: 20, padding: "36px", border: "1px solid rgba(255,255,255,0.07)" }}>
            {sent ? (
              <div style={{ textAlign: "center", padding: "48px 0" }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>&#10003;</div>
                <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: 22, color: "#d4af37", margin: "0 0 12px" }}>Message Sent!</h3>
                <p style={{ fontFamily: "'DM Sans',sans-serif", color: "rgba(255,255,255,0.6)", fontSize: 14 }}>Our team will contact you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {[
                  { label: "Full Name", key: "name", type: "text", ph: "John Doe" },
                  { label: "Email", key: "email", type: "email", ph: "john@example.com" },
                  { label: "Phone", key: "phone", type: "tel", ph: "+234 800 000 0000" },
                ].map(f => (
                  <div key={f.key}>
                    <label style={{ display: "block", fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: "rgba(255,255,255,0.45)", letterSpacing: 0.5, marginBottom: 8 }}>{f.label}</label>
                    <input type={f.type} placeholder={f.ph} value={form[f.key as keyof typeof form]} onChange={e => setForm({ ...form, [f.key]: e.target.value })} required style={{ width: "100%", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, padding: "12px 14px", color: "#fff", fontFamily: "'DM Sans',sans-serif", fontSize: 14, outline: "none", boxSizing: "border-box" }} />
                  </div>
                ))}
                <div>
                  <label style={{ display: "block", fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: "rgba(255,255,255,0.45)", letterSpacing: 0.5, marginBottom: 8 }}>Preferred Plan</label>
                  <select value={form.plan} onChange={e => setForm({ ...form, plan: e.target.value })} style={{ width: "100%", background: "#0a0e17", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, padding: "12px 14px", color: "#fff", fontFamily: "'DM Sans',sans-serif", fontSize: 14, outline: "none" }}>
                    {PLANS.map(p => <option key={p}>{p}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ display: "block", fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: "rgba(255,255,255,0.45)", letterSpacing: 0.5, marginBottom: 8 }}>Message</label>
                  <textarea placeholder="Tell us about the property you're looking for..." value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} rows={4} style={{ width: "100%", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, padding: "12px 14px", color: "#fff", fontFamily: "'DM Sans',sans-serif", fontSize: 14, outline: "none", resize: "vertical", boxSizing: "border-box" }} />
                </div>
                <button type="submit" style={{ width: "100%", padding: "14px", background: "linear-gradient(135deg,#d4af37,#b8962e)", border: "none", borderRadius: 8, color: "#0a0e17", fontFamily: "'DM Sans',sans-serif", fontSize: 15, fontWeight: 700, cursor: "pointer", marginTop: 4 }}>Send Message</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer({ onNav }: { onNav: (s: string) => void }) {
  return (
    <footer style={{ background: "#04070e", borderTop: "1px solid rgba(212,175,55,0.12)", padding: "60px 2rem 32px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 48, marginBottom: 48 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
             <img src={uppertech} alt="" style={{ width: 200, height: 50,marginLeft:50,borderRadius: 5, }}/>
              
            </div>
            <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 14, color: "rgba(255,255,255,0.45)", lineHeight: 1.7, maxWidth: 280 }}>Nigeria's premier real estate platform offering flexible daily, weekly, monthly and outright property ownership.</p>
          </div>
          {[
            { title: "Company", links: ["About", "Properties", "Plans", "Contact"] },
            { title: "Plans", links: ["Daily Payment Plan", "Weekly Payment Plan", "Monthly Payment Plan", "Outright Purchase"] },
            { title: "Legal", links: ["Privacy Policy", "Terms of Service", "Cookie Policy"] },
          ].map(col => (
            <div key={col.title}>
              <h4 style={{ fontFamily: "'DM Sans',sans-serif", fontWeight: 600, fontSize: 14, color: "#fff", letterSpacing: 0.5, marginBottom: 16 }}>{col.title}</h4>
              {col.links.map(l => (
                <div key={l} style={{ marginBottom: 10 }}>
                  <button onClick={() => onNav(l.toLowerCase().split(" ")[0])} style={{ background: "none", border: "none", fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: "rgba(255,255,255,0.4)", cursor: "pointer", padding: 0 }}>{l}</button>
                </div>
              ))}
            </div>
          ))}
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.07)", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: "rgba(255,255,255,0.3)", margin: 0 }}>2025 Uppertech Properties Ltd. All rights reserved.</p>
          <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: "rgba(255,255,255,0.3)", margin: 0 }}>RC: 1234567 - CAC Registered</p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState("home");

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    setActiveSection(id);
  };

  useEffect(() => {
    const link1 = document.createElement("link");
    link1.rel = "preconnect"; link1.href = "https://fonts.googleapis.com";
    const link2 = document.createElement("link");
    link2.rel = "preconnect"; link2.href = "https://fonts.gstatic.com"; link2.crossOrigin = "";
    const link3 = document.createElement("link");
    link3.rel = "stylesheet";
    link3.href = "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,700&family=DM+Sans:wght@400;500;600;700&display=swap";
    document.head.append(link1, link2, link3);
    document.body.style.margin = "0";
    document.body.style.background = "#070b14";
    document.body.style.overflowX = "hidden";

    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) setActiveSection(e.target.id); });
    }, { threshold: 0.4 });
    ["home", "properties", "plans", "about", "contact"].forEach(id => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <div style={{ background: "#070b14", minHeight: "100vh" }}>
      <Navbar activeSection={activeSection} onNav={scrollToSection} />
      <Hero onNav={scrollToSection} />
      <Stats />
      <Properties />
      <Plans />
      <Testimonials />
      <About />
      <Contact />
      <Footer onNav={scrollToSection} />
    </div>
  );
}