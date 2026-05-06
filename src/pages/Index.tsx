import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform, AnimatePresence, type Variants } from "framer-motion";
import exterior from "@/assets/exterior.jpg";
import secondi from "@/assets/secondi.jpg";
import caprese from "@/assets/caprese.jpg";
import pizza from "@/assets/pizza.jpg";
import carbonara from "@/assets/carbonara.jpg";
import pappardelle from "@/assets/pappardelle.jpg";
import caesar from "@/assets/caesar.jpg";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};
const stagger: Variants = { visible: { transition: { staggerChildren: 0.12 } } };

const NAV = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "/menu", route: true },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reservations", href: "#reserve" },
];

function Navbar() {
  const [show, setShow] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight - 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.nav
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -80, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 30 }}
          className="glass fixed top-0 left-0 right-0 z-50"
        >
          <div className="container-bt flex items-center justify-between h-16">
            <a href="#home" className="font-display text-[22px] font-semibold text-foreground">Bettucci</a>
            <ul className="hidden md:flex items-center gap-8 text-sm text-foreground/80">
              {NAV.map((n) => (
                <li key={n.href}>
                  {n.route ? (
                    <Link to={n.href} className="hover:text-accent transition-colors">{n.label}</Link>
                  ) : (
                    <a href={n.href} className="hover:text-accent transition-colors">{n.label}</a>
                  )}
                </li>
              ))}
            </ul>
            <a href="#reserve" className="hidden md:inline-flex items-center px-5 h-10 rounded-full bg-accent text-accent-foreground text-sm font-semibold hover:bg-[hsl(351,86%,36%)] transition-colors">Book a Table</a>
            <button aria-label="Menu" className="md:hidden w-10 h-10 flex flex-col justify-center items-center gap-1.5" onClick={() => setOpen(!open)}>
              <span className={`w-6 h-px bg-foreground transition-transform ${open ? "translate-y-[6px] rotate-45" : ""}`} />
              <span className={`w-6 h-px bg-foreground transition-opacity ${open ? "opacity-0" : ""}`} />
              <span className={`w-6 h-px bg-foreground transition-transform ${open ? "-translate-y-[6px] -rotate-45" : ""}`} />
            </button>
          </div>
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="md:hidden overflow-hidden glass"
              >
                <ul className="flex flex-col items-center gap-6 py-10 text-2xl font-display">
                  {NAV.map((n) => (
                    <li key={n.href}>
                      {n.route ? (
                        <Link onClick={() => setOpen(false)} to={n.href}>{n.label}</Link>
                      ) : (
                        <a onClick={() => setOpen(false)} href={n.href}>{n.label}</a>
                      )}
                    </li>
                  ))}
                  <a onClick={() => setOpen(false)} href="#reserve" className="px-6 h-12 inline-flex items-center rounded-full bg-accent text-accent-foreground text-base">Book a Table</a>
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, 200]);
  return (
    <section id="home" ref={ref} className="relative h-screen w-full overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        <img src={exterior} alt="Bettucci restaurant exterior with string lights" className="w-full h-[120%] object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/60" />
      <motion.div
        initial="hidden" animate="visible" variants={stagger}
        className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 text-white"
      >
        <motion.p variants={fadeUp} className="uppercase tracking-[0.3em] text-xs md:text-sm opacity-80 mb-6">Authentic Italian Since 1987</motion.p>
        <motion.h1 variants={fadeUp} className="font-display font-bold text-5xl md:text-7xl lg:text-[80px] leading-[1.05] drop-shadow-lg">
          Bettucci<br/><span className="font-medium">Ristorante &amp; Pizzeria</span>
        </motion.h1>
        <motion.p variants={fadeUp} className="mt-6 text-lg md:text-xl font-light max-w-xl">
          Handcrafted pasta. Wood-fired pizza. A taste of Napoli.
        </motion.p>
        <motion.div variants={fadeUp} className="mt-10 flex flex-col sm:flex-row gap-4">
          <Link to="/menu" className="px-8 h-14 inline-flex items-center justify-center rounded-full bg-white text-foreground font-semibold text-[17px] hover:bg-foreground hover:text-white transition-colors duration-300">Explore Our Menu</Link>
          <a href="#reserve" className="px-8 h-14 inline-flex items-center justify-center rounded-full border border-white/80 text-white font-semibold text-[17px] hover:bg-white hover:text-foreground transition-colors duration-300">Reserve a Table</a>
        </motion.div>
      </motion.div>
      <motion.a href="#intro" aria-label="Scroll" animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }} className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/80 z-10">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"/></svg>
      </motion.a>
    </section>
  );
}

function Intro() {
  return (
    <section id="intro" className="section bg-background">
      <div className="container-bt grid md:grid-cols-5 gap-12 md:gap-20 items-center">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} className="md:col-span-3">
          <div className="w-12 h-px bg-accent mb-8" />
          <h2 className="font-display text-4xl md:text-6xl font-semibold leading-[1.05]">"Food is our love language."</h2>
          <p className="mt-8 text-lg text-muted-foreground max-w-xl">
            Bettucci Ristorante &amp; Pizzeria brings the warmth of a Neapolitan kitchen to your table. Every dish is made with imported Italian ingredients, slow-fermented doughs, and generations of passion.
          </p>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.8, ease: [0.22,1,0.36,1] }} className="md:col-span-2">
          <img src={caprese} alt="Burrata Caprese" loading="lazy" className="w-full aspect-[4/5] object-cover rounded-2xl shadow-[0_20px_60px_-20px_rgba(0,0,0,0.25)]" />
        </motion.div>
      </div>
    </section>
  );
}


function Featured() {
  const wipe: Variants = {
    hidden: { clipPath: "inset(0 100% 0 0)" },
    visible: { clipPath: "inset(0 0% 0 0)", transition: { duration: 1, ease: "easeOut" } },
  };
  const cell = "relative overflow-hidden rounded-2xl group";
  return (
    <section className="section bg-background">
      <div className="container-bt">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={stagger} className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 h-[600px] md:h-[640px]">
          <motion.div variants={wipe} className={`${cell} md:col-span-2 md:row-span-2`}>
            <img src={pizza} alt="Wood-fired pizza" loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
              <span className="text-white font-display text-2xl">Pizza Bianca Ortolana</span>
            </div>
          </motion.div>
          <motion.div variants={wipe} className={cell}>
            <img src={pappardelle} alt="Pappardelle" loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
              <span className="text-white font-display text-xl">Pappardelle al Ragù</span>
            </div>
          </motion.div>
          <motion.div variants={wipe} className={cell}>
            <img src={secondi} alt="Tagliata di Manzo" loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
              <span className="text-white font-display text-xl">Tagliata di Manzo</span>
            </div>
          </motion.div>
        </motion.div>
        <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mt-10 font-display text-2xl md:text-3xl text-muted-foreground italic">Every plate tells a story.</motion.p>
      </div>
    </section>
  );
}

function About() {
  const items = [
    { icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 2 L4 8 L4 20 L20 20 L20 8 Z"/><path d="M9 14a3 3 0 1 1 6 0"/><path d="M12 11v.01"/></svg>
    ), title: "Wood-Fired Tradition", desc: "Our pizzas are baked at 900°F in a wood-fired oven, achieving a perfectly leopard-spotted crust." },
    { icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.5 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6"/></svg>
    ), title: "Fresh Daily", desc: "All pasta is made in-house every morning by hand, using semola di grano duro and free-range eggs." },
    { icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M8 22h8"/><path d="M12 11v11"/><path d="M19 3H5l1 7a6 6 0 0 0 12 0Z"/></svg>
    ), title: "Curated Wine", desc: "Handpicked Italian wines — Chianti, Barolo, Aglianico — to complement every dish on the menu." },
  ];
  return (
    <section id="about" className="section bg-surface">
      <div className="container-bt">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} className="text-center mb-16">
          <div className="w-12 h-px bg-accent mx-auto mb-8" />
          <h2 className="font-display text-4xl md:text-6xl font-semibold">The House of Bettucci</h2>
        </motion.div>
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="grid md:grid-cols-3 gap-12">
          {items.map((it) => (
            <motion.div key={it.title} variants={fadeUp} className="text-center">
              <div className="text-accent inline-flex mb-6">{it.icon}</div>
              <h3 className="font-display text-2xl font-semibold mb-3">{it.title}</h3>
              <p className="text-muted-foreground">{it.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

const GALLERY = [exterior, pizza, carbonara, caprese, pappardelle, secondi, caesar];

function Gallery() {
  const [lightbox, setLightbox] = useState<string | null>(null);
  return (
    <section id="gallery" className="section bg-background">
      <div className="container-bt">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} className="text-center mb-16">
          <div className="w-12 h-px bg-accent mx-auto mb-8" />
          <h2 className="font-display text-4xl md:text-6xl font-semibold">A Feast for the Eyes</h2>
        </motion.div>
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.05 }} className="columns-1 sm:columns-2 lg:columns-3 gap-6 [column-fill:_balance]">
          {GALLERY.map((src, i) => (
            <motion.button key={i} variants={fadeUp} onClick={() => setLightbox(src)} className="block w-full mb-6 rounded-xl overflow-hidden break-inside-avoid group">
              <img src={src} alt="" loading="lazy" className="w-full h-auto group-hover:brightness-110 group-hover:scale-[1.02] transition-all duration-500" />
            </motion.button>
          ))}
        </motion.div>
      </div>
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center p-6"
          >
            <button aria-label="Close" className="absolute top-6 right-6 text-white text-3xl">×</button>
            <motion.img initial={{ scale: 0.95 }} animate={{ scale: 1 }} src={lightbox} className="max-w-full max-h-full object-contain rounded-lg" />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function Reserve() {
  const [sent, setSent] = useState(false);
  return (
    <section id="reserve" className="relative section overflow-hidden">
      <div className="absolute inset-0">
        <img src={exterior} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/65" />
      </div>
      <div className="container-bt relative">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="text-center text-white mb-12">
          <h2 className="font-display text-4xl md:text-6xl font-semibold">Join Us for an Unforgettable Evening</h2>
          <p className="mt-4 text-white/80 text-lg">Reserve your table and let us take care of the rest.</p>
        </motion.div>
        <motion.form
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}
          onSubmit={(e) => { e.preventDefault(); setSent(true); }}
          className="glass-card max-w-2xl mx-auto p-8 md:p-10 rounded-2xl"
        >
          {sent ? (
            <div className="py-8 text-center">
              <h3 className="font-display text-3xl mb-2">Grazie!</h3>
              <p className="text-muted-foreground">Your request has been received. We'll confirm shortly.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { n: "name", p: "Full name", t: "text", full: false },
                { n: "email", p: "Email", t: "email", full: false },
                { n: "phone", p: "Phone", t: "tel", full: false },
                { n: "size", p: "Party size", t: "number", full: false },
                { n: "date", p: "Date", t: "date", full: false },
                { n: "time", p: "Time", t: "time", full: false },
              ].map((f) => (
                <div key={f.n} className={f.full ? "md:col-span-2" : ""}>
                  <input required name={f.n} type={f.t} placeholder={f.p}
                    className="w-full bg-transparent border-0 border-b border-foreground/30 focus:border-accent outline-none py-3 text-foreground placeholder:text-muted-foreground transition-colors" />
                </div>
              ))}
              <div className="md:col-span-2">
                <textarea name="notes" rows={3} placeholder="Special requests"
                  className="w-full bg-transparent border-0 border-b border-foreground/30 focus:border-accent outline-none py-3 text-foreground placeholder:text-muted-foreground resize-none transition-colors" />
              </div>
              <button type="submit" className="md:col-span-2 h-14 rounded-full bg-accent text-accent-foreground font-semibold hover:bg-[hsl(351,86%,36%)] transition-colors">
                Reserve My Table
              </button>
            </div>
          )}
        </motion.form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-foreground text-background pt-20 pb-10">
      <div className="container-bt">
        <h3 className="font-display text-4xl text-center mb-12">Bettucci</h3>
        <div className="grid md:grid-cols-3 gap-10 text-sm">
          <div>
            <h4 className="font-display text-xl mb-3">About</h4>
            <p className="text-background/70">Authentic Italian cuisine since 1987. Family-run, fire-baked, and forever in love with tradition.</p>
          </div>
          <div>
            <h4 className="font-display text-xl mb-3">Navigate</h4>
            <ul className="space-y-2 text-background/70">
              {NAV.map((n) => <li key={n.href}><a href={n.href} className="hover:text-accent transition-colors">{n.label}</a></li>)}
            </ul>
          </div>
          <div>
            <h4 className="font-display text-xl mb-3">Visit</h4>
            <p className="text-background/70">Via Roma 12, Napoli<br/>+39 081 555 0187<br/>Tue–Sun · 18:00 – 23:30</p>
          </div>
        </div>
        <div className="border-t border-background/15 mt-12 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-background/50">© 2025 Bettucci Ristorante &amp; Pizzeria. All rights reserved.</p>
          <div className="flex gap-5 text-background/70">
            {["Instagram","Facebook","TripAdvisor"].map((s) => (
              <a key={s} href="#" aria-label={s} className="hover:text-accent transition-colors text-xs uppercase tracking-widest">{s}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Index() {
  return (
    <main className="bg-background overflow-x-hidden">
      <Navbar />
      <Hero />
      <Intro />
      <Featured />
      <About />
      <Gallery />
      <Reserve />
      <Footer />
    </main>
  );
}
