import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowLeft, Gift, Heart, KeyRound, LogOut, Moon, Pause, Plane, Play, Sparkles, Star, UserRound, Volume2, X } from "lucide-react";
import { birthdayConfig } from "./config/birthdayConfig";
import { memories } from "./config/memories";
import { moments } from "./config/moments";
import { letterConfig } from "./config/letterConfig";
import { useCountdown } from "./hooks/useCountdown";
import "./index.css";

const waitingMessages = [
  "Something magical is waiting for you...",
  "A little happiness is on its way.",
  "The stars have saved the best for today.",
  "Your special moment is getting closer.",
];
const publicAssetPath = (path) => `${import.meta.env.BASE_URL}${path}`;
const introBackground = `url("${publicAssetPath("images/bg-images/dreamy-cherry-blossom-sunset-meadow.webp")}")`;
const countdownBackground = `url("${publicAssetPath("images/bg-images/dreamy-cherry-blossom-sunset.webp")}")`;
const dashboardBackground = `url("${publicAssetPath("images/bg-images/dashboard-gift-scene.webp")}")`;
const authSessionKey = "birthdayExperienceAuthenticated";

function getAge(birthDate, today = new Date()) {
  const [birthYear, birthMonth, birthDay] = birthDate.split("-").map(Number);
  const hasHadBirthday = today.getMonth() + 1 > birthMonth
    || (today.getMonth() + 1 === birthMonth && today.getDate() >= birthDay);
  return today.getFullYear() - birthYear - (hasHadBirthday ? 0 : 1);
}

function FloatingDecor({ hearts = false }) {
  const items = useMemo(() => Array.from({ length: hearts ? 16 : 18 }, (_, i) => ({
    id: i, left: `${(i * 37 + 9) % 97}%`, delay: `${(i % 7) * 0.55}s`,
    duration: `${hearts ? 5.5 + (i % 5) : 7 + (i % 5)}s`, size: hearts ? 14 + (i % 4) * 4 : 10 + (i % 4) * 4,
  })), [hearts]);
  return <div className="floating-decor" aria-hidden="true">{items.map((item) => hearts ? (
    <Heart key={item.id} className="floating-heart" style={{ left: item.left, width: item.size, height: item.size, animationDelay: item.delay, animationDuration: item.duration }} />
  ) : (
    <Star key={item.id} className="floating-star" style={{ left: item.left, width: item.size, height: item.size, animationDelay: item.delay, animationDuration: item.duration }} />
  ))}</div>;
}

function Cloud({ className = "" }) {
  return <div className={`cloud ${className}`} aria-hidden="true"><span /><span /><span /></div>;
}

function LoaderScreen() {
  const reduceMotion = useReducedMotion();
  return (
    <motion.main
      className="screen loader-screen"
      role="status"
      aria-label="Loading birthday surprise"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="loader-panel">
        <motion.div
          className="loader-mark"
          animate={reduceMotion ? {} : { y: [0, -7, 0], scale: [1, 1.04, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <img src={publicAssetPath("birthday-favicon.png")} alt="" fetchPriority="high" decoding="async" />
        </motion.div>
        <p className="eyebrow">Preparing your little world</p>
        <div className="loader-progress" aria-hidden="true"><span /></div>
        <p className="loader-caption">Sprinkling a little magic...</p>
      </div>
    </motion.main>
  );
}

function AnimatedBear() {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className="animated-bear"
      role="img"
      aria-label="A smiling teddy bear waving"
      animate={reduceMotion ? {} : { y: [0, -8, 0], rotate: [0, 1.5, 0, -1.5, 0] }}
      transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
    >
      <Sparkles className="bear-sparkle bear-sparkle-one" />
      <Sparkles className="bear-sparkle bear-sparkle-two" />
      <svg viewBox="0 0 240 230" fill="none" aria-hidden="true">
        <ellipse cx="120" cy="216" rx="66" ry="9" fill="#80628E" fillOpacity=".14" />
        <circle cx="72" cy="69" r="27" fill="#B98462" />
        <circle cx="72" cy="69" r="15" fill="#E8B99D" />
        <circle cx="168" cy="69" r="27" fill="#B98462" />
        <circle cx="168" cy="69" r="15" fill="#E8B99D" />
        <ellipse cx="120" cy="158" rx="60" ry="58" fill="#D3A27E" stroke="#A8795A" strokeWidth="3" />
        <ellipse cx="120" cy="166" rx="34" ry="31" fill="#F0D4BC" />
        <ellipse cx="83" cy="192" rx="24" ry="15" fill="#C79270" />
        <ellipse cx="157" cy="192" rx="24" ry="15" fill="#C79270" />
        <ellipse cx="80" cy="124" rx="24" ry="17" transform="rotate(-24 80 124)" fill="#D3A27E" stroke="#A8795A" strokeWidth="3" />
        <ellipse cx="120" cy="88" rx="57" ry="51" fill="#D3A27E" stroke="#A8795A" strokeWidth="3" />
        <path d="M92 150c8-11 20-16 28-16s20 5 28 16l-7 12H99l-7-12Z" fill="#E98FAF" />
        <path d="m120 147 16 12-16 10-16-10 16-12Z" fill="#D87699" />
        <circle cx="100" cy="91" r="5.5" fill="#57485C" />
        <circle cx="140" cy="91" r="5.5" fill="#57485C" />
        <ellipse cx="120" cy="111" rx="25" ry="19" fill="#F0D4BC" />
        <path d="m114 106 6-5 6 5-6 7-6-7Z" fill="#80586A" />
        <path d="M120 113c-2 6-7 8-11 5m11-5c2 6 7 8 11 5" stroke="#80586A" strokeWidth="2.5" strokeLinecap="round" />
        <ellipse cx="88" cy="111" rx="8" ry="5" fill="#E996A8" fillOpacity=".72" />
        <ellipse cx="152" cy="111" rx="8" ry="5" fill="#E996A8" fillOpacity=".72" />
        <g className="bear-wave">
          <path d="M163 146c20-5 30-22 26-40" stroke="#A8795A" strokeWidth="23" strokeLinecap="round" />
          <circle cx="187" cy="101" r="16" fill="#D3A27E" stroke="#A8795A" strokeWidth="3" />
          <ellipse cx="187" cy="103" rx="6" ry="4" fill="#F0D4BC" />
          <circle cx="182" cy="97" r="2" fill="#F0D4BC" />
          <circle cx="187" cy="95" r="2" fill="#F0D4BC" />
          <circle cx="192" cy="97" r="2" fill="#F0D4BC" />
        </g>
        <path d="M74 58c4-5 10-8 16-8m59 0c6 0 12 3 16 8" stroke="#F7E5D5" strokeWidth="4" strokeLinecap="round" />
      </svg>
    </motion.div>
  );
}

function ChickCompanion() {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className="countdown-chick"
      role="img"
      aria-label="A cheerful animated little chick"
      animate={reduceMotion ? {} : { y: [0, -8, 0], rotate: [0, 3, 0, -2, 0] }}
      transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
    >
      <svg viewBox="0 0 140 175" fill="none" aria-hidden="true">
        <ellipse cx="70" cy="164" rx="38" ry="7" fill="#80628E" fillOpacity=".13" />
        <path d="M56 145 48 158m36-13 8 13" stroke="#E9995D" strokeWidth="7" strokeLinecap="round" />
        <ellipse cx="70" cy="119" rx="43" ry="39" fill="#F8D77C" stroke="#D8AB53" strokeWidth="3" />
        <path d="M38 115c-17-1-24-13-19-24 12 0 24 6 31 17" fill="#F4CA66" stroke="#D8AB53" strokeWidth="3" strokeLinejoin="round" />
        <path d="M102 113c15-12 25-7 27 3-7 11-18 14-30 9" fill="#F4CA66" stroke="#D8AB53" strokeWidth="3" strokeLinejoin="round" />
        <circle cx="70" cy="73" r="48" fill="#FFE69A" stroke="#D8AB53" strokeWidth="3" />
        <path d="M54 31c-5-12 4-18 11-8 7-13 17-8 14 4 12-5 17 5 7 11H57l-3-7Z" fill="#F7D268" stroke="#D8AB53" strokeWidth="2.5" strokeLinejoin="round" />
        <ellipse cx="54" cy="75" rx="4.5" ry="6" fill="#5D5368" />
        <ellipse cx="86" cy="75" rx="4.5" ry="6" fill="#5D5368" />
        <ellipse cx="43" cy="88" rx="7" ry="4.5" fill="#F3A3A6" fillOpacity=".8" />
        <ellipse cx="97" cy="88" rx="7" ry="4.5" fill="#F3A3A6" fillOpacity=".8" />
        <path d="m61 84 9 2 9-2-9 12-9-12Z" fill="#E9995D" stroke="#D8834F" strokeWidth="2" strokeLinejoin="round" />
        <path d="M105 49c5-4 9-4 13-1" stroke="#FFF8D9" strokeWidth="4" strokeLinecap="round" />
      </svg>
    </motion.div>
  );
}

function CatMascot() {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className="cat-mascot"
      aria-hidden="true"
      animate={reduceMotion ? {} : { y: [0, -18, 0], rotate: [0, -4, 2, 0], scale: [1, 1.05, 1] }}
      transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
    >
      <svg viewBox="0 0 220 230" fill="none">
        <ellipse cx="111" cy="214" rx="66" ry="10" fill="#80628E" fillOpacity=".16" />
        <path d="M151 167c34 5 42-16 34-32-5-9-14-10-19-4" stroke="#9D83B6" strokeWidth="12" strokeLinecap="round" />
        <ellipse cx="111" cy="160" rx="57" ry="52" fill="#E8DFF5" stroke="#8974A2" strokeWidth="3" />
        <path d="m55 82 8-55 49 34m2 0 49-34 7 55" fill="#E8DFF5" stroke="#8974A2" strokeWidth="3" strokeLinejoin="round" />
        <path d="m72 70 3-25 23 19m38 0 22-19 3 26" fill="#F2B7CC" />
        <ellipse cx="111" cy="101" rx="66" ry="56" fill="#E8DFF5" stroke="#8974A2" strokeWidth="3" />
        <ellipse cx="87" cy="101" rx="5" ry="7" fill="#5F536F" />
        <ellipse cx="135" cy="101" rx="5" ry="7" fill="#5F536F" />
        <ellipse cx="70" cy="119" rx="10" ry="6" fill="#EBA9C0" fillOpacity=".8" />
        <ellipse cx="152" cy="119" rx="10" ry="6" fill="#EBA9C0" fillOpacity=".8" />
        <path d="m105 116 6 5 6-5c-1-5-11-5-12 0Z" fill="#D8799C" />
        <path d="M111 121c-2 6-7 8-11 5m11-5c2 6 7 8 11 5" stroke="#756286" strokeWidth="2.5" strokeLinecap="round" />
        <ellipse cx="78" cy="197" rx="22" ry="11" fill="#E8DFF5" stroke="#8974A2" strokeWidth="3" />
        <ellipse cx="145" cy="197" rx="22" ry="11" fill="#E8DFF5" stroke="#8974A2" strokeWidth="3" />
        <path d="M64 158c-14 3-23 13-21 22 2 9 14 8 29 1m82-23c14 3 23 13 21 22-2 9-14 8-29 1" fill="#E8DFF5" stroke="#8974A2" strokeWidth="3" strokeLinecap="round" />
        <path d="m112 145 5 11 12 1-9 8 3 12-11-6-10 6 2-12-9-8 12-1 5-11Z" fill="#FFD47E" stroke="#D39A52" strokeWidth="2" strokeLinejoin="round" />
      </svg>
    </motion.div>
  );
}

function PigMascot() {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className="pig-mascot"
      aria-hidden="true"
      animate={reduceMotion ? {} : { y: [0, -14, 0], rotate: [0, -3, 2, 0], scale: [1, 0.99, 1.02, 1] }}
      transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
    >
      <svg viewBox="0 0 220 225" fill="none">
        <ellipse cx="112" cy="210" rx="66" ry="9" fill="#80628E" fillOpacity=".15" />
        <path className="pig-tail" d="M167 157c30 7 28 31 11 31-10 0-12-9-6-13 4-3 9 0 8 4" stroke="#D77F9D" strokeWidth="7" strokeLinecap="round" />
        <ellipse cx="112" cy="158" rx="60" ry="48" fill="#F5B7C7" stroke="#C97894" strokeWidth="3" />
        <ellipse cx="79" cy="195" rx="19" ry="11" fill="#E99FB5" stroke="#C97894" strokeWidth="3" />
        <ellipse cx="145" cy="195" rx="19" ry="11" fill="#E99FB5" stroke="#C97894" strokeWidth="3" />
        <path d="M59 73 52 34c-2-12 8-17 17-8l24 26m52 21 14-38c4-11 16-11 19 1l8 40" fill="#F5B7C7" stroke="#C97894" strokeWidth="3" strokeLinejoin="round" />
        <path d="m62 51 18 11-15-2m82-7-8 15 18-8" fill="#E88FAB" />
        <ellipse cx="111" cy="99" rx="69" ry="58" fill="#F8C7D3" stroke="#C97894" strokeWidth="3" />
        <ellipse cx="86" cy="92" rx="5" ry="7" fill="#5D5368" />
        <ellipse cx="135" cy="92" rx="5" ry="7" fill="#5D5368" />
        <ellipse cx="111" cy="113" rx="28" ry="21" fill="#E99EB4" stroke="#CF8098" strokeWidth="2.5" />
        <ellipse cx="101" cy="112" rx="4" ry="6" fill="#9E6077" />
        <ellipse cx="121" cy="112" rx="4" ry="6" fill="#9E6077" />
        <ellipse cx="68" cy="111" rx="10" ry="6" fill="#E98EA8" fillOpacity=".75" />
        <ellipse cx="154" cy="111" rx="10" ry="6" fill="#E98EA8" fillOpacity=".75" />
        <path d="M104 127c4 5 10 5 14 0" stroke="#A9617A" strokeWidth="2.5" strokeLinecap="round" />
        <path d="m111 39 5 10 11 1-8 7 3 11-11-6-10 6 2-11-8-7 11-1 5-10Z" fill="#FFE19B" stroke="#D9A854" strokeWidth="2" strokeLinejoin="round" />
        <path d="M68 79c5-5 10-7 15-7m43 0c6 0 11 2 15 7" stroke="#FFF1E8" strokeWidth="4" strokeLinecap="round" />
      </svg>
    </motion.div>
  );
}

function Intro({ onEnter }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.main className="screen intro-screen" style={{ "--screen-background": introBackground }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: reduceMotion ? 1 : 1.04 }}>
      <FloatingDecor /><Cloud className="cloud-one" /><Cloud className="cloud-two" />
      <motion.div className="intro-glow" animate={reduceMotion ? {} : { scale: [1, 1.08, 1], rotate: [0, 4, 0] }} transition={{ duration: 7, repeat: Infinity }} />
      <CatMascot /><PigMascot />
      <motion.div className="intro-content" initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.9, ease: "easeOut" }}>
        <div className="tiny-badge"><Sparkles size={15} />A tiny world for a wonderful soul</div>
        <h1>Psst... Someone has prepared<br />something special for you...</h1>
        <motion.button className="primary-button intro-button" onClick={onEnter} whileHover={reduceMotion ? {} : { y: -4, scale: 1.02 }} whileTap={{ scale: 0.97 }}>
          Enter Your Little World <Heart size={17} fill="currentColor" />
        </motion.button>
      </motion.div>
    </motion.main>
  );
}

function CountdownScreen({ countdown, name }) {
  const [messageIndex, setMessageIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  useEffect(() => {
    const timer = window.setInterval(() => setMessageIndex((current) => (current + 1) % waitingMessages.length), 4000);
    return () => window.clearInterval(timer);
  }, []);
  if (!countdown.configured) return (
    <motion.main className="screen countdown-screen setup-screen" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <FloatingDecor /><div className="setup-card"><div className="setup-icon"><Moon size={34} /></div>
        <p className="eyebrow">A little setup first</p><h1>Your magical moment is almost ready</h1>
        <p>Add the birthday date in <code>src/config/birthdayConfig.js</code> to start the countdown. The surprise will stay tucked away until then.</p>
      </div>
    </motion.main>
  );
  const values = [["Days", countdown.days], ["Hours", countdown.hours], ["Minutes", countdown.minutes], ["Seconds", countdown.seconds]];
  return (
    <motion.main className="screen countdown-screen" style={{ "--screen-background": countdownBackground }} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <FloatingDecor /><Cloud className="cloud-one" /><Cloud className="cloud-two" />
      <motion.div className="countdown-content" initial={{ y: 22, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
        <p className="eyebrow">A surprise is waiting for {name}</p><h1>Something magical is waiting for you...</h1>
        <p className="countdown-subtitle">Your special day is getting closer!</p>
        <div className="countdown-grid" aria-live="polite">{values.map(([label, value]) => (
          <motion.div className="countdown-card" key={label} layout><AnimatePresence mode="popLayout">
            <motion.strong
              key={value}
              initial={reduceMotion ? { opacity: 1 } : { y: -14, opacity: 0, scale: 0.8 }}
              animate={reduceMotion ? { opacity: 1 } : { y: 0, opacity: 1, scale: [1.12, 1] }}
              exit={reduceMotion ? { opacity: 0 } : { y: 14, opacity: 0, scale: 0.86 }}
              transition={{ duration: reduceMotion ? 0 : 0.38, ease: "easeOut" }}
            >
              {String(value).padStart(2, "0")}
            </motion.strong>
          </AnimatePresence><span>{label}</span></motion.div>
        ))}</div>
        <motion.p className="waiting-message" key={messageIndex} initial={{ opacity: 0 }} animate={{ opacity: 1 }}><Sparkles size={14} /> {waitingMessages[messageIndex]}</motion.p>
        <div className="countdown-characters">
          <ChickCompanion />
          <AnimatedBear />
        </div>
      </motion.div>
    </motion.main>
  );
}

function UnlockedEntry({ name, onContinue }) {
  return (
    <motion.main className="screen countdown-screen entry-screen" style={{ "--screen-background": countdownBackground }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <FloatingDecor /><Cloud className="cloud-one" /><Cloud className="cloud-two" />
      <motion.section className="entry-card" initial={{ y: 22, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
        <div className="entry-icon"><Gift size={30} /></div>
        <p className="eyebrow">The wait is over</p>
        <h1>Now you can enter your little world, {name}!</h1>
        <p>Your special surprise is ready whenever you are.</p>
        <motion.button className="primary-button entry-button" onClick={onContinue} whileHover={{ y: -3, scale: 1.02 }} whileTap={{ scale: 0.97 }}>
          Enter Your Little World <Heart size={17} fill="currentColor" />
        </motion.button>
      </motion.section>
    </motion.main>
  );
}

function BirthdayLogin({ onLogin, onBack }) {
  const [nameInput, setNameInput] = useState("");
  const [codeInput, setCodeInput] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const { acceptedName, secretCode } = birthdayConfig.loginSettings;

    if (!secretCode) {
      setError("The login code is not configured. Add it to your local .env.local file.");
      return;
    }

    if (nameInput.trim().toLocaleLowerCase() !== acceptedName.trim().toLocaleLowerCase() || codeInput !== secretCode) {
      setError("That name or secret code doesn't match. Please try again.");
      return;
    }

    setError("");
    onLogin();
  };

  return (
    <motion.main className="screen countdown-screen login-screen" style={{ "--screen-background": countdownBackground }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <FloatingDecor /><Cloud className="cloud-one" /><Cloud className="cloud-two" />
      <motion.section className="login-card" initial={{ y: 22, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
        <div className="entry-icon"><Heart size={28} fill="currentColor" /></div>
        <p className="eyebrow">Just for you</p>
        <h1>Welcome to your little world</h1>
        <p className="login-intro">A little secret is needed to open your surprise.</p>
        <form className="login-form" onSubmit={handleSubmit}>
          <label htmlFor="birthday-login-name">Your name</label>
          <div className="login-input-wrap">
            <UserRound size={18} aria-hidden="true" />
            <input id="birthday-login-name" name="name" autoComplete="username" value={nameInput} onChange={(event) => setNameInput(event.target.value)} placeholder="sithumi" required />
          </div>
          <label htmlFor="birthday-login-code">Secret code</label>
          <div className="login-input-wrap">
            <KeyRound size={18} aria-hidden="true" />
            <input id="birthday-login-code" name="secretCode" type="password" autoComplete="current-password" value={codeInput} onChange={(event) => setCodeInput(event.target.value)} placeholder="Enter your secret code" required />
          </div>
          {error && <p className="login-error" role="alert">{error}</p>}
          <button className="primary-button login-submit" type="submit">Unlock My Surprise <Heart size={16} fill="currentColor" /></button>
        </form>
        <button className="login-back" type="button" onClick={onBack}><ArrowLeft size={15} /> Back</button>
      </motion.section>
    </motion.main>
  );
}

function GiftReveal({ name, onComplete }) {
  const reduceMotion = useReducedMotion();
  const [opened, setOpened] = useState(false);
  useEffect(() => {
    if (!opened) return undefined;
    const timer = window.setTimeout(onComplete, reduceMotion ? 250 : 1700);
    return () => window.clearTimeout(timer);
  }, [opened, onComplete, reduceMotion]);
  return (
    <motion.main className={`screen gift-screen ${opened ? "is-bursting" : ""}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <FloatingDecor /><div className="gift-rays" />
      {[...Array(36)].map((_, i) => <span key={i} className="confetti" style={{ "--x": `${(i * 37) % 100}%`, "--delay": `${(i % 8) * 0.08}s`, "--color": ["#ff91b7", "#bca7ff", "#ffdca8", "#91d7f4"][i % 4] }} />)}
      <motion.button
        type="button"
        className={`reveal-gift ${opened ? "is-open" : ""}`}
        aria-label={opened ? "Birthday gift opening" : "Tap to open your birthday gift"}
        onClick={() => setOpened(true)}
        disabled={opened}
        initial={{ y: 40, scale: 0.7, opacity: 0 }}
        animate={reduceMotion
          ? { opacity: 1 }
          : opened
            ? { y: -8, scale: [1, 1.18, 0.92, 1.25], opacity: [1, 1, 1, 0], rotate: [0, -5, 5, 0] }
            : { y: [0, -5, 0], scale: 1, opacity: 1, rotate: [0, -2, 2, 0] }}
        transition={opened
          ? { duration: 1.5, ease: "easeInOut" }
          : { delay: 0.3, duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="lid"><span /><i /></div><div className="box"><span /><i /></div><div className="gift-light" />
      </motion.button>
      <motion.p key={opened ? "opened" : "closed"} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        {opened ? (
          <>A little magic for <strong>{name}</strong> ♡</>
        ) : (
          <>
            For <strong>{name}</strong> ♡
            <span className="gift-desktop-hint">Click the gift box to continue</span>
            <span className="gift-mobile-hint">Tap the gift box to continue</span>
          </>
        )}
      </motion.p>
    </motion.main>
  );
}

function MusicPlayer() {
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.35);
  const [open, setOpen] = useState(false);
  const audioRef = useRef(null);
  useEffect(() => { if (audioRef.current) audioRef.current.volume = volume; }, [volume]);
  const toggle = async () => {
    if (!audioRef.current) return;
    if (playing) { audioRef.current.pause(); setPlaying(false); }
    else { try { await audioRef.current.play(); setPlaying(true); } catch { setPlaying(false); } }
  };
  return (
    <div className="music-player">
      <audio ref={audioRef} loop preload="none" src={publicAssetPath("music/the_mountain-happy-birthday-576570.mp3")} />
      <div className="music-settings" id="music-settings" hidden={!open}>
        <p className="music-title">Birthday music</p>
        <div className="music-controls">
          <button className="music-play-button" type="button" onClick={toggle} aria-label={playing ? "Pause music" : "Play music"}>
            {playing ? <Pause size={17} /> : <Play size={17} />}
          </button>
          <Volume2 size={16} aria-hidden="true" />
          <input type="range" min="0" max="1" step="0.05" value={volume} onChange={(event) => setVolume(Number(event.target.value))} aria-label="Music volume" />
        </div>
      </div>
      <button
        className="music-toggle"
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-label={open ? "Close music controls" : "Open music controls"}
        aria-expanded={open}
        aria-controls="music-settings"
      >
        <Volume2 size={21} />
      </button>
    </div>
  );
}

function BirthdayHero({ name, message }) {
  const age = getAge(birthdayConfig.birthDate);
  return <section className="celebration-hero" id="celebration" style={{ "--hero-background": dashboardBackground }}>
    <FloatingDecor hearts />
    <motion.div className="hero-copy" initial={{ y: 30, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }}>
      <p className="eyebrow"><Sparkles size={16} /> Today is all about you</p>
      <h1>Happy Birthday!</h1>
      <h2>{name}</h2>
      <motion.div className="hero-age-badge" role="note" aria-label={`${age} years of magic`}
        initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.25, duration: 0.55 }}>
        <span className="hero-age-number">{age}</span>
        <span className="hero-age-copy"><strong>years of magic</strong><span>and a lifetime of lovely moments</span></span>
        <Sparkles className="hero-age-sparkle" size={18} aria-hidden="true" />
      </motion.div>
      <p className="birthday-message">{message}</p>
      <motion.a className="primary-button" href="#memories" whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }}>Explore Your Surprise <Heart size={17} fill="currentColor" /></motion.a>
    </motion.div>
    <a className="scroll-cue" href="#memories" aria-label="Scroll to memories"><ArrowDown size={19} /></a>
  </section>;
}

function MemoryGallery() {
  const [selected, setSelected] = useState(null);
  return <section className="content-section memories-section" id="memories"><div className="section-heading"><p className="eyebrow">A little scrapbook</p><h2>Memory Lane</h2><p>The moments that made us smile, laugh, and hold on a little longer.</p></div>
    <div className="memory-grid">{memories.map((memory, i) => (
      <motion.button className={`polaroid polaroid-${i + 1}`} key={memory.title} onClick={() => setSelected(memory)} initial={{ y: 30, opacity: 0 }} whileInView={{ y: 0, opacity: 1, rotate: [-2, 1, -1][i % 3] }} viewport={{ once: true, amount: 0.25 }} whileHover={{ y: -10, rotate: 0, scale: 1.02 }}>
        <img src={memory.src} alt={memory.title} loading="lazy" decoding="async" /><strong>{memory.title}</strong><span>{memory.caption}</span>
      </motion.button>
    ))}</div>
    <AnimatePresence>{selected && <motion.div className="lightbox" role="dialog" aria-modal="true" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)}>
      <button className="lightbox-close" aria-label="Close photo" onClick={() => setSelected(null)}><X /></button>
      <motion.div className="lightbox-card" initial={{ scale: 0.85, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9 }} onClick={(e) => e.stopPropagation()}><img src={selected.src} alt={selected.title} decoding="async" /><h3>{selected.title}</h3><p>{selected.caption}</p></motion.div>
    </motion.div>}</AnimatePresence>
  </section>;
}

function MomentIcon({ name }) {
  if (name === "heart") return <Heart />;
  if (name === "moon") return <Moon />;
  return <Sparkles />;
}

function SpecialMoments() {
  return <section className="content-section moments-section" id="moments"><div className="section-heading"><p className="eyebrow">Collected with love</p><h2>Little Moments, Big Memories</h2></div>
    <div className="moment-grid">{moments.map((moment, i) => <motion.article key={moment.title} initial={{ y: 28, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ delay: i * 0.12 }} whileHover={{ y: -8 }}>
      <div className="moment-icon"><MomentIcon name={moment.icon} /></div><h3>{moment.title}</h3><p>{moment.message}</p>
    </motion.article>)}</div>
  </section>;
}

function BirthdayLetter() {
  const [open, setOpen] = useState(false);
  const stageRef = useRef(null);
  useEffect(() => {
    if (open) stageRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [open]);
  return <section className={`content-section letter-section ${open ? "is-open" : ""}`} id="letter"><div className="section-heading"><p className="eyebrow">Sealed with a little love</p><h2>A Little Letter For You</h2><p className="letter-hint">Tap the envelope to read a little something from my heart.</p></div>
    <motion.button ref={stageRef} className={`letter-stage ${open ? "is-open" : ""}`} onClick={() => setOpen((current) => !current)} aria-label={open ? "Close birthday letter" : "Open birthday letter"} aria-expanded={open} initial={{ y: 30, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }}>
      <div className="letter-paper"><p className="letter-greeting">{letterConfig.greeting}</p>{letterConfig.paragraphs.map((p) => <p key={p}>{p}</p>)}<p className="letter-closing">{letterConfig.closing}</p><Heart className="letter-heart" fill="currentColor" /></div>
      <div className="envelope"><div className="envelope-back" /><div className="envelope-flap" /><div className="envelope-front" /><div className="seal"><Heart fill="currentColor" /></div></div>
    </motion.button>
  </section>;
}

function FinalSurprise({ onReplay }) {
  return <section className="final-section"><FloatingDecor /><motion.div initial={{ y: 30, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }}>
    <motion.div className="glowing-heart" animate={{ scale: [1, 1.09, 1] }} transition={{ duration: 2, repeat: Infinity }}><Heart fill="currentColor" /></motion.div>
    <p className="eyebrow">And now, one last thing...</p><h2>And this little world was made just for you...</h2><p>May your new year be as kind, bright, and beautiful as you are.</p>
    {birthdayConfig.unlockSettings.allowReplay && <button className="secondary-button" onClick={onReplay}>Replay the Birthday Experience <Gift size={17} /></button>}
  </motion.div></section>;
}

function DashboardNav({ name, onLogout, onDate, onHome, datePage }) {
  return (
    <motion.nav className="dashboard-nav" initial={{ y: -24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} aria-label="Birthday dashboard">
      <a className="dashboard-brand" href="#celebration" aria-label={`${name}'s birthday home`}
        onClick={datePage ? (event) => { event.preventDefault(); onHome(); } : undefined}>
        <img src={publicAssetPath("birthday-favicon.png")} alt="" decoding="async" />
        <span>{name}</span>
      </a>
      <div className="dashboard-links">
        {datePage ? (
          <>
            <a href="#celebration" onClick={(event) => { event.preventDefault(); onHome(); }}>Home</a>
            <a className="date-nav-link" href="#date" aria-current="page"><Plane size={15} aria-hidden="true" /><span>Date</span></a>
          </>
        ) : (
          <>
            <a href="#celebration">Home</a>
            <a href="#memories">Memories</a>
            <a href="#moments">Moments</a>
            <a href="#letter">Letter</a>
            <a className="date-nav-link" href="#date" onClick={(event) => { event.preventDefault(); onDate(); }}><Plane size={15} aria-hidden="true" /><span>Date</span></a>
          </>
        )}
      </div>
      <button className="logout-button" onClick={onLogout}><LogOut size={17} /><span>Log out</span></button>
    </motion.nav>
  );
}

function DateComingSoon({ onHome }) {
  return (
    <motion.main id="date" className="date-page" aria-labelledby="date-page-title"
      initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
      <FloatingDecor />
      <motion.section className="date-content" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.12, duration: 0.45 }}>
        <div className="date-icon"><Plane size={30} aria-hidden="true" /></div>
        <p className="eyebrow">A little adventure for us</p>
        <h1 id="date-page-title">Our Little Getaway</h1>
        <p className="date-description">A sweet little trip for just the two of us is being planned.</p>
        <div className="coming-soon-badge"><Sparkles size={16} aria-hidden="true" /> Coming soon...</div>
        <button className="primary-button date-home-button" type="button" onClick={onHome}>Back to birthday home <Heart size={16} fill="currentColor" /></button>
      </motion.section>
    </motion.main>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <p><Heart size={14} fill="currentColor" aria-hidden="true" /> Developed by <a href="https://sathirasugeesvara.github.io" target="_blank" rel="noreferrer">Sathira Sugeesvara</a></p>
    </footer>
  );
}

function Celebration({ name, message, onReplay, onLogout }) {
  const [datePage, setDatePage] = useState(false);
  const goToDate = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setDatePage(true);
  };
  const goHome = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setDatePage(false);
  };
  return (
    <>
      <DashboardNav name={name} onLogout={onLogout} onDate={goToDate} onHome={goHome} datePage={datePage} />
      <AnimatePresence mode="wait" initial={false}>
        {datePage ? (
          <DateComingSoon key="date-page" onHome={goHome} />
        ) : (
          <motion.main key="birthday-dashboard" className="celebration" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <BirthdayHero name={name} message={message} />
            <MemoryGallery /><SpecialMoments /><BirthdayLetter /><FinalSurprise onReplay={onReplay} />
            <SiteFooter />
          </motion.main>
        )}
      </AnimatePresence>
      <MusicPlayer />
    </>
  );
}

export default function App() {
  const countdown = useCountdown(birthdayConfig.birthdayDate);
  const [screen, setScreen] = useState(() => (
    window.sessionStorage.getItem(authSessionKey) === "true" && countdown.unlocked
      ? "celebration"
      : "loading"
  ));
  const transitionTimer = useRef(null);
  const name = birthdayConfig.birthdayName || "Your Special Person";
  const navigateTo = useCallback((nextScreen) => {
    if (transitionTimer.current) window.clearTimeout(transitionTimer.current);
    setScreen("loading");
    transitionTimer.current = window.setTimeout(() => {
      setScreen(nextScreen);
      transitionTimer.current = null;
    }, 550);
  }, []);

  useEffect(() => {
    if (screen !== "loading") return undefined;
    const timer = window.setTimeout(() => setScreen("intro"), 1100);
    return () => window.clearTimeout(timer);
  }, [screen]);

  useEffect(() => () => {
    if (transitionTimer.current) window.clearTimeout(transitionTimer.current);
  }, []);

  useEffect(() => {
    if (countdown.unlocked && screen === "countdown") navigateTo("unlocked");
  }, [countdown.unlocked, screen, navigateTo]);

  const enterWorld = () => {
    if (countdown.unlocked) navigateTo("unlocked");
    else navigateTo("countdown");
  };
  const showLogin = () => navigateTo("login");
  const completeLogin = () => {
    window.sessionStorage.setItem(authSessionKey, "true");
    navigateTo(birthdayConfig.unlockSettings.showGiftReveal ? "gift" : "celebration");
  };
  const completeGift = useCallback(() => navigateTo("celebration"), [navigateTo]);
  const logout = useCallback(() => {
    window.sessionStorage.removeItem(authSessionKey);
    window.scrollTo(0, 0);
    navigateTo("login");
  }, [navigateTo]);
  const replay = () => {
    window.sessionStorage.removeItem(authSessionKey);
    window.scrollTo({ top: 0, behavior: "smooth" });
    navigateTo(countdown.unlocked ? "unlocked" : "intro");
  };
  return <AnimatePresence mode="wait">
    {screen === "loading" && <LoaderScreen key="loading" />}
    {screen === "intro" && <Intro key="intro" onEnter={enterWorld} />}
    {screen === "countdown" && <CountdownScreen key="countdown" countdown={countdown} name={name} />}
    {screen === "unlocked" && <UnlockedEntry key="unlocked" name={name} onContinue={showLogin} />}
    {screen === "login" && <BirthdayLogin key="login" onLogin={completeLogin} onBack={() => navigateTo("unlocked")} />}
    {screen === "gift" && <GiftReveal key="gift" name={name} onComplete={completeGift} />}
    {screen === "celebration" && <Celebration key="celebration" name={name} message={birthdayConfig.birthdayMessage} onReplay={replay} onLogout={logout} />}
  </AnimatePresence>;
}
