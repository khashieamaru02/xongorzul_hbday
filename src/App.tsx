import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import Particles from "./Particles";
import {
  BIRTHDAY_TRACK, MAIN_PHOTO, STORY_PHOTO, STORY, MEMORY_INTRO, LETTER, LETTER_SIGN,
  REMINDERS,
} from "./data";

const ease = [0.22, 1, 0.36, 1] as const;
const rise = { initial: { opacity: 0, y: 28 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-10%" }, transition: { duration: 1.1, ease } };

/* ---------- Photo with graceful placeholder ---------- */
function Photo({ src, alt, className, showPlaceholder = true }: { src: string; alt: string; className?: string; showPlaceholder?: boolean }) {
  const [bad, setBad] = useState(false);
  if (bad) return showPlaceholder ? <div className={`ph ${className ?? ""}`} role="img" aria-label="Add her photograph at public/photos/khongorzul.jpg"><span>Add photograph</span></div> : null;
  return <img className={className} src={src} alt={alt} loading="lazy" decoding="async" onError={() => setBad(true)} />;
}

/* ---------- Intro ---------- */
function Intro({ onEnter }: { onEnter: () => void }) {
  const [burst, setBurst] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const go = () => { setBurst((b) => b + 1); setLeaving(true); setTimeout(onEnter, 1500); };
  return (
    <motion.section className="intro" animate={leaving ? { opacity: 0, scale: 1.08, filter: "blur(10px)" } : {}} transition={{ duration: 1.5, ease }}>
      <div className="galaxy" /><Particles burst={burst} count={130} />
      <div className="intro-text">
        <motion.p className="intro-a" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>IN A WORLD FULL OF PEOPLE...</motion.p>
        <motion.h1 className="intro-b" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease, delay: 0.2 }}>THERE IS ONLY ONE <span className="metal">KHONGORZUL.</span></motion.h1>
        <motion.p className="intro-c" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.8 }}>A little universe, created just for you.</motion.p>
        <motion.button className="btn" onClick={go} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 1.1 }}>ENTER HER UNIVERSE</motion.button>
      </div>
    </motion.section>
  );
}

/* ---------- Nav ---------- */
const LINKS: [string, string][] = [["hero", "Khongorzul"], ["story", "Her world"], ["memories", "Memories"], ["letter", "Letter"], ["reminders", "Tracklist"]];
function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="nav" aria-label="Sections">
      <button className="nav-btn" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}>{open ? "✕" : "✦"}</button>
      <AnimatePresence>
        {open && (
          <motion.ul initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            {LINKS.map(([id, label]) => <li key={id}><a href={`#${id}`} onClick={() => setOpen(false)}>{label}</a></li>)}
          </motion.ul>
        )}
      </AnimatePresence>
    </nav>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const ty = useTransform(scrollYProgress, [0, 1], ["0%", "-25%"]);
  return (
    <section id="hero" ref={ref} className="hero">
      <div className="beam b1" /><div className="beam b2" />
      <motion.div className="hero-photo" style={{ y }} initial={{ clipPath: "inset(100% 0 0 0)" }} animate={{ clipPath: "inset(0% 0 0 0)" }} transition={{ duration: 2, ease, delay: 0.3 }}>
        <Photo src={MAIN_PHOTO} alt="Khongorzul" showPlaceholder={false} />
      </motion.div>
      <motion.div className="hero-text" style={{ y: ty }}>
        <motion.h2 className="hero-name" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.6, ease, delay: 1.2 }}>KHONGORZUL.</motion.h2>
        <motion.p className="hero-line" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2, duration: 1.4 }}>ANOTHER YEAR. ANOTHER CHAPTER. STILL EXTRAORDINARY.</motion.p>
        <motion.p className="hero-hb" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.6, duration: 1.4 }}>HAPPY BIRTHDAY.</motion.p>
        <motion.p className="hero-sub" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.1, duration: 1.4 }}>Tonight, your universe shines a little brighter.</motion.p>
      </motion.div>
    </section>
  );
}

const Sec = ({ id, title, children, cls = "" }: { id: string; title: string; children: ReactNode; cls?: string }) => (
  <section id={id} className={`sec ${cls}`}>
    <motion.h2 className="sec-title" {...rise}>{title}</motion.h2>
    {children}
  </section>
);

/* ---------- Story ---------- */
const Story = () => (
  <Sec id="story" title="SHE WRITES HER OWN STORY." cls="story">
    <div className="story-grid">
      <motion.div className="frame tall" {...rise}><Photo src={STORY_PHOTO} alt="Khongorzul portrait" /></motion.div>
      <div className="story-copy">{STORY.map((p, i) => <motion.p key={i} {...rise} transition={{ ...rise.transition, delay: i * 0.12 }}>{p}</motion.p>)}</div>
    </div>
  </Sec>
);

/* ---------- Memories ---------- */
function Memories() {
  return (
    <Sec id="memories" title="SMALL MOMENTS. BEAUTIFUL MEMORIES.">
      <div className="intro-copy">{MEMORY_INTRO.map((p, i) => <motion.p key={i} {...rise}>{p}</motion.p>)}</div>
    </Sec>
  );
}

/* ---------- Letter ---------- */
function Letter({ onOpen, playbackError }: { onOpen: () => void; playbackError: string | null }) {
  const [open, setOpen] = useState(false);
  return (
    <section id="letter" className="sec letter-sec">
      <motion.h2 className="sec-title" {...rise}>FROM SOMEONE WHO REMEMBERS.</motion.h2>
      {!open ? (
        <motion.button className="seal" onClick={() => { onOpen(); setOpen(true); }} {...rise} aria-label="Open the letter"><span>Open the letter</span></motion.button>
      ) : (
        <motion.article className="paper" initial={{ opacity: 0, y: 60, rotateX: -12 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ duration: 1.4, ease }}>
          {LETTER.map((p, i) => <motion.p key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 + i * 0.45, duration: 1 }}>{p}</motion.p>)}
          <motion.p className="sign" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 + LETTER.length * 0.45, duration: 1.4 }}>{LETTER_SIGN}</motion.p>
        </motion.article>
      )}
      {playbackError && <p className="hint" role="alert">{playbackError}</p>}
    </section>
  );
}

/* ---------- 10 reminders ---------- */
function Reminders() {
  const [open, setOpen] = useState<Set<number>>(new Set());
  const glyphs = ["✦", "◇", "☽", "✧", "◆", "○", "✶", "△", "❖", "☆"];
  const toggle = (i: number) => setOpen((s) => { const n = new Set(s); n.has(i) ? n.delete(i) : n.add(i); return n; });
  return (
    <Sec id="reminders" title="TEN LITTLE REMINDERS.">
      <ol className="tracks">
        {REMINDERS.map(([t, m], i) => (
          <motion.li key={i} {...rise}>
            <button className="track" aria-expanded={open.has(i)} onClick={() => toggle(i)}>
              <span className="no">{String(i + 1).padStart(2, "0")}</span>
              <span className="tt">{t}</span>
              <span className="gl" aria-hidden>{glyphs[i]}</span>
            </button>
            <AnimatePresence initial={false}>
              {open.has(i) && <motion.p className="msg" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.7, ease }}>{m}</motion.p>}
            </AnimatePresence>
          </motion.li>
        ))}
      </ol>
    </Sec>
  );
}

/* ---------- App ---------- */
export default function App() {
  const [entered, setEntered] = useState(false);
  const [playbackError, setPlaybackError] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const enter = () => { setEntered(true); scrollTo(0, 0); };
  const playBirthdayTrack = () => {
    const audio = audioRef.current;
    if (!audio) return;
    setPlaybackError(null);
    void audio.play().catch((error: unknown) => {
      console.error("Could not play the birthday track.", error);
      setPlaybackError("音楽を再生できませんでした。音源ファイルを確認してください。");
    });
  };
  useEffect(() => { document.body.style.overflow = entered ? "" : "hidden"; }, [entered]);
  return (
    <>
      <audio ref={audioRef} src={BIRTHDAY_TRACK} preload="none" />
      {!entered && <Intro onEnter={enter} />}
      {entered && (
        <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 2 }}>
          <Nav />
          <div className="grain" aria-hidden />
          <Hero /><Story /><Memories /><Letter onOpen={playBirthdayTrack} playbackError={playbackError} /><Reminders />
        </motion.main>
      )}
    </>
  );
}
