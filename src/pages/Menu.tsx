import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { MENU, CATS, type Item } from "@/data/menu";
import exterior from "@/assets/exterior.jpg";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Menu() {
  const [active, setActive] = useState("All");
  const [query, setQuery] = useState("");

  useEffect(() => { window.scrollTo({ top: 0 }); }, []);

  const filtered = useMemo(() => {
    return MENU.filter((m) => {
      const okCat = active === "All" || m.cat === active;
      const okQ = !query || m.name.toLowerCase().includes(query.toLowerCase()) || (m.desc?.toLowerCase().includes(query.toLowerCase()) ?? false);
      return okCat && okQ;
    });
  }, [active, query]);

  const grouped = useMemo(() => {
    const map = new Map<string, Item[]>();
    filtered.forEach((it) => {
      if (!map.has(it.cat)) map.set(it.cat, []);
      map.get(it.cat)!.push(it);
    });
    return Array.from(map.entries());
  }, [filtered]);

  return (
    <div className="min-h-screen bg-[#0E0B08] text-[#F2EAD8]">
      {/* Top bar */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-[#0E0B08]/70 border-b border-[#F2EAD8]/10">
        <div className="container-bt flex items-center justify-between h-16">
          <Link to="/" className="font-display text-xl font-semibold tracking-wide">Bettucci</Link>
          <Link to="/" className="text-xs uppercase tracking-[0.25em] text-[#F2EAD8]/70 hover:text-[#E8B447] transition-colors">← Back home</Link>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={exterior} alt="" className="w-full h-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0E0B08]/60 via-[#0E0B08]/85 to-[#0E0B08]" />
        </div>
        <div className="relative container-bt py-24 md:py-36 text-center">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="text-[#E8B447] text-xs md:text-sm uppercase tracking-[0.4em] mb-6">
            ◆ La Carta ◆
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: "easeOut" }} className="font-display text-5xl md:text-7xl lg:text-8xl leading-[1] italic">
            The Bettucci
            <br/>
            <span className="not-italic font-bold">Menu</span>
          </motion.h1>
          <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.5, duration: 0.7 }} className="w-32 h-px bg-[#E8B447] mx-auto my-8 origin-center" />
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="max-w-xl mx-auto text-[#F2EAD8]/70 italic font-display text-lg md:text-xl">
            "Mangia bene, ridi spesso, ama molto."
          </motion.p>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="text-[#F2EAD8]/50 mt-3 text-sm">Eat well, laugh often, love much.</motion.p>
        </div>
      </section>

      {/* Sticky filter rail */}
      <div className="sticky top-16 z-30 backdrop-blur-xl bg-[#0E0B08]/85 border-y border-[#F2EAD8]/10">
        <div className="container-bt py-4 flex flex-col md:flex-row gap-4 items-stretch md:items-center">
          <div className="flex-1 overflow-x-auto -mx-1 px-1">
            <div className="flex gap-2 w-max">
              {CATS.map((c) => (
                <button
                  key={c}
                  onClick={() => setActive(c)}
                  className={`px-4 h-9 rounded-full text-xs uppercase tracking-[0.18em] whitespace-nowrap border transition-all duration-300 ${
                    active === c
                      ? "bg-[#E8B447] text-[#0E0B08] border-[#E8B447]"
                      : "border-[#F2EAD8]/20 text-[#F2EAD8]/70 hover:border-[#E8B447]/60 hover:text-[#E8B447]"
                  }`}
                >{c}</button>
              ))}
            </div>
          </div>
          <div className="relative md:w-64">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search the menu…"
              className="w-full h-9 bg-transparent border border-[#F2EAD8]/20 rounded-full px-4 text-sm text-[#F2EAD8] placeholder:text-[#F2EAD8]/40 focus:outline-none focus:border-[#E8B447] transition-colors"
            />
          </div>
        </div>
      </div>

      {/* Menu list */}
      <main className="container-bt py-16 md:py-24">
        <AnimatePresence mode="wait">
          {grouped.length === 0 ? (
            <motion.p key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center text-[#F2EAD8]/50 py-32 italic font-display text-2xl">
              Nothing matches "{query}"
            </motion.p>
          ) : (
            <motion.div key={active + query} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-20 md:space-y-28">
              {grouped.map(([cat, items]) => (
                <section key={cat}>
                  <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} className="mb-10 md:mb-14 flex items-end justify-between gap-6 border-b border-[#F2EAD8]/15 pb-6">
                    <div>
                      <p className="text-[#E8B447] text-[11px] uppercase tracking-[0.4em] mb-2">{String(items.length).padStart(2, "0")} dishes</p>
                      <h2 className="font-display text-4xl md:text-6xl italic">{cat}</h2>
                    </div>
                    <div className="hidden md:block text-[#F2EAD8]/40 font-display italic text-2xl">— {cat === "Pizza" ? "Forno a legna" : cat === "Pasta" ? "Fatta in casa" : cat === "Wine" ? "Carta dei vini" : "Della casa"} —</div>
                  </motion.div>

                  <ul className="grid md:grid-cols-2 gap-x-14 gap-y-8">
                    {items.map((it, i) => (
                      <motion.li
                        key={cat + it.name}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.5, delay: (i % 6) * 0.05 }}
                        className="group"
                      >
                        <div className="flex items-baseline gap-3">
                          <h3 className="font-display text-xl md:text-2xl text-[#F2EAD8] group-hover:text-[#E8B447] transition-colors">
                            {it.name}
                          </h3>
                          <span className="flex-1 border-b border-dotted border-[#F2EAD8]/25 translate-y-[-4px]" />
                          {it.price ? (
                            <span className="font-display text-lg md:text-xl text-[#E8B447] tabular-nums whitespace-nowrap">{it.price}</span>
                          ) : (
                            <span className="text-xs uppercase tracking-[0.25em] text-[#F2EAD8]/40">ask server</span>
                          )}
                        </div>
                        {it.desc && (
                          <p className="mt-2 text-sm text-[#F2EAD8]/55 italic leading-relaxed max-w-md">{it.desc}</p>
                        )}
                      </motion.li>
                    ))}
                  </ul>
                </section>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer note */}
        <div className="mt-32 text-center">
          <div className="inline-flex flex-col items-center gap-4">
            <div className="w-12 h-px bg-[#E8B447]" />
            <p className="font-display italic text-2xl md:text-3xl text-[#F2EAD8]/80">Buon appetito.</p>
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#F2EAD8]/40">Prices in Ethiopian Birr · service included</p>
            <Link to="/#reserve" className="mt-6 px-7 h-12 inline-flex items-center rounded-full bg-[#E8B447] text-[#0E0B08] font-semibold text-sm tracking-wide hover:bg-[#F2EAD8] transition-colors">
              Reserve a Table
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
