import { useState } from "react";

// ─── STYLES & CONFIG ─────────────────────────────────────────────────────────
const FONT_CSS = `
@import url('https://fonts.googleapis.com/css2?family=David+Libre:wght@400;500;700&family=Mona+Sans:wght@400;800&family=Instrument+Serif:ital@0;1&display=swap');

* { box-sizing: border-box; margin: 0; padding: 0; }

body {
  background-color: #141414;
  color: #FFFFFF;
  font-family: 'Mona Sans', sans-serif;
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
}

/* Animations */
@keyframes swipeRight { to { transform: translateX(120%) rotate(15deg); opacity: 0; } }
@keyframes swipeLeft { to { transform: translateX(-120%) rotate(-15deg); opacity: 0; } }
@keyframes popIn { from { transform: scale(0.9); opacity: 0; } to { transform: scale(1); opacity: 1; } }

.swipe-right { animation: swipeRight 0.4s forwards; }
.swipe-left { animation: swipeLeft 0.4s forwards; }
.pop-in { animation: popIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); }

/* Buttons */
.primary-btn {
  background-color: #FF3A1A;
  color: #FFFFFF;
  border: none;
  padding: 16px 32px;
  font-family: 'Mona Sans', sans-serif;
  font-weight: 800;
  font-size: 16px;
  cursor: pointer;
  text-transform: uppercase;
  letter-spacing: 1px;
  transition: transform 0.2s, background-color 0.2s;
  border-radius: 4px;
}
.primary-btn:hover { transform: translateY(-2px); background-color: #ff5238; }

.card-btn {
  border: 2px solid #000000;
  background: transparent;
  color: #000000;
  font-weight: 800;
  padding: 16px 24px;
  cursor: pointer;
  font-size: 18px;
  text-transform: uppercase;
  transition: all 0.2s;
  flex: 1;
}
.card-btn.keep:hover { background: #FF3A1A; color: #FFFFFF; border-color: #FF3A1A; }
.card-btn.pass:hover { background: #000000; color: #FFFFFF; }

.hebrew-text {
  font-family: 'David Libre', serif;
  direction: rtl;
}
`;

const P = {
  bg: "#141414",
  primary: "#FF3A1A",
  card: "#FFFFFF",
  ink: "#000000",
  dim: "#888888"
};

const MOOD_CATEGORIES = ["fun", "cozy", "dark", "mind-blowing", "emotional", "intense", "adventure", "indie"];

// ─── NEW DATABASE STRUCTURE ──────────────────────────────────────────────────
const MOVIES_DB = [
  { 
    id: 1, movie: "Pulp Fiction", year: 1994, genres: ["Crime", "Drama"], moods: ["fun", "intense", "dark"], 
    country: "USA", runtime: 154, imdb: 8.9, rt: 92, 
    synopsis: "חייהם של שני רוצחים שכירים, מתאגרף, אשתו של גנגסטר ושני שודדים מצטלבים בלוס אנג'לס." 
  },
  { 
    id: 2, movie: "Midsommar", year: 2019, genres: ["Horror", "Drama"], moods: ["dark", "mind-blowing", "intense"], 
    country: "USA/Sweden", runtime: 148, imdb: 7.1, rt: 83, 
    synopsis: "זוג אמריקאי נוסע לפסטיבל אמצע הקיץ בשוודיה, שמהר מאוד הופך לכת מוזרה ואלימה." 
  },
  { 
    id: 3, movie: "The Grand Budapest Hotel", year: 2014, genres: ["Comedy", "Adventure"], moods: ["fun", "cozy", "indie"], 
    country: "USA/Germany", runtime: 99, imdb: 8.1, rt: 92, 
    synopsis: "הרפתקאותיו של גוסטב ה., קונסיירז' אגדי במלון אירופאי מפורסם, ונער הלובי שהופך לחברו הקרוב." 
  },
  { 
    id: 4, movie: "Interstellar", year: 2014, genres: ["Sci-Fi", "Drama"], moods: ["mind-blowing", "emotional", "adventure"], 
    country: "USA", runtime: 169, imdb: 8.6, rt: 73, 
    synopsis: "צוות אסטרונאוטים טס דרך חור תולעת בחלל בניסיון למצוא כוכב לכת חדש עבור האנושות הגוועת." 
  },
  { 
    id: 5, movie: "Parasite", year: 2019, genres: ["Thriller", "Comedy"], moods: ["dark", "intense", "mind-blowing"], 
    country: "South Korea", runtime: 132, imdb: 8.5, rt: 99, 
    synopsis: "משפחה ענייה חודרת בהדרגה לחייה של משפחה עשירה ויוצרת שרשרת אירועים הרסנית." 
  }
];

// ─── MAIN COMPONENT ──────────────────────────────────────────────────────────
export default function CineMatch() {
  const [step, setStep] = useState("HOME"); // HOME, SOLO_MOOD, SWIPING, FINAL_ROUND, WINNER, LOBBY (Multiplayer)
  const [selectedMood, setSelectedMood] = useState(null);
  const [deck, setDeck] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [likedMovies, setLikedMovies] = useState([]);
  const [winner, setWinner] = useState(null);
  const [swipeDir, setSwipeDir] = useState(null);

  // --- ACTIONS ---
  const handleSelectMood = (mood) => {
    setSelectedMood(mood);
    const filtered = MOVIES_DB.filter(m => m.moods.includes(mood));
    setDeck(filtered.sort(() => Math.random() - 0.5));
    setCurrentIndex(0);
    setLikedMovies([]);
    setStep("SWIPING");
  };

  const handleSwipe = (direction) => {
    setSwipeDir(direction);
    setTimeout(() => {
      if (direction === 'right') setLikedMovies(prev => [...prev, deck[currentIndex]]);
      setSwipeDir(null);
      
      if (currentIndex < deck.length - 1) {
        setCurrentIndex(prev => prev + 1);
      } else {
        setStep("FINAL_ROUND");
      }
    }, 400);
  };

  const resetApp = () => {
    setStep("HOME");
    setSelectedMood(null);
    setWinner(null);
    setLikedMovies([]);
  };

  // --- RENDERERS ---
  return (
    <div style={{ minHeight: "100vh", padding: "40px 20px", display: "flex", flexDirection: "column", alignItems: "center" }}>
      <style>{FONT_CSS}</style>

      {/* HEADER LOGO */}
      <h1 
        onClick={resetApp}
        style={{ 
          fontFamily: "'Instrument Serif', serif", fontSize: 48, color: P.card, 
          marginBottom: 40, letterSpacing: "-1px", textAlign: "center", cursor: "pointer" 
        }}
      >
        🍿 CINE-MATCH
      </h1>

      {/* STEP: HOME MODE SELECTOR */}
      {step === "HOME" && (
        <div className="pop-in" style={{ width: "100%", maxWidth: 500, textAlign: "center", marginTop: 40 }}>
          <h2 style={{ fontSize: 24, marginBottom: 40, fontWeight: 300 }}>How are we playing tonight?</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <button 
              onClick={() => setStep("SOLO_MOOD")}
              className="primary-btn"
              style={{ padding: "24px", fontSize: 20 }}
            >
              SOLO MODE
            </button>
            <button 
              onClick={() => setStep("LOBBY")}
              style={{ 
                background: "transparent", color: P.card, border: `2px solid ${P.dim}`, 
                padding: "24px", fontSize: 20, cursor: "pointer", fontFamily: "'Mona Sans', sans-serif", fontWeight: 800 
              }}
            >
              PARTY MODE (MULTIPLAYER)
            </button>
          </div>
        </div>
      )}

      {/* STEP: MULTIPLAYER LOBBY (PLACEHOLDER) */}
      {step === "LOBBY" && (
        <div className="pop-in" style={{ width: "100%", maxWidth: 500, textAlign: "center", border: `1px solid ${P.dim}`, padding: 40 }}>
          <h2 style={{ fontSize: 32, marginBottom: 20, color: P.primary }}>MULTIPLAYER LOBBY</h2>
          <p style={{ color: P.dim, marginBottom: 30, lineHeight: 1.5 }}>
            Server connection required. Soon you will be able to create a room, invite friends via code, and swipe together until a unanimous match is found!
          </p>
          <button className="primary-btn" onClick={() => setStep("HOME")}>BACK TO SOLO</button>
        </div>
      )}

      {/* STEP: SOLO MOOD SELECT */}
      {step === "SOLO_MOOD" && (
        <div className="pop-in" style={{ width: "100%", maxWidth: 700, textAlign: "center" }}>
          <h2 style={{ fontSize: 24, marginBottom: 40, fontWeight: 300 }}>Select your mood.</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 16 }}>
            {MOOD_CATEGORIES.map(mood => (
              <button 
                key={mood} onClick={() => handleSelectMood(mood)}
                style={{
                  background: P.card, color: P.ink, border: "none", padding: "24px 10px",
                  fontSize: 20, fontFamily: "'Instrument Serif', serif", fontStyle: "italic",
                  cursor: "pointer", transition: "transform 0.2s", borderRadius: 4
                }}
                onMouseOver={(e) => e.currentTarget.style.transform = "scale(1.05)"}
                onMouseOut={(e) => e.currentTarget.style.transform = "scale(1)"}
              >
                {mood}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* STEP: SWIPING */}
      {step === "SWIPING" && deck.length > 0 && (
        <div style={{ width: "100%", maxWidth: 450, position: "relative" }}>
          <div style={{ textAlign: "center", marginBottom: 20, color: P.dim, fontSize: 14 }}>
            Movie {currentIndex + 1} of {deck.length}
          </div>
          
          <div 
            className={swipeDir === 'right' ? 'swipe-right' : swipeDir === 'left' ? 'swipe-left' : 'pop-in'}
            style={{ background: P.card, color: P.ink, padding: "40px 30px", borderRadius: 8 }}
          >
            {/* META INFO */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16, fontSize: 12, fontWeight: 800 }}>
              <span style={{ textTransform: "uppercase", letterSpacing: "1px" }}>{deck[currentIndex].year} • {deck[currentIndex].country}</span>
              <span>{deck[currentIndex].runtime} MIN</span>
            </div>
            
            {/* TITLE */}
            <h2 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 56, lineHeight: 1, marginBottom: 16, color: P.primary, letterSpacing: "-1px" }}>
              {deck[currentIndex].movie}
            </h2>

            {/* RATINGS */}
            <div style={{ display: "flex", gap: 16, marginBottom: 20, fontSize: 14, fontWeight: 800, fontFamily: "'Mona Sans', sans-serif" }}>
              <span style={{ background: "#F5C518", color: "#000", padding: "4px 8px", borderRadius: 4 }}>IMDb: {deck[currentIndex].imdb}</span>
              <span style={{ background: "#FA320A", color: "#FFF", padding: "4px 8px", borderRadius: 4 }}>RT: {deck[currentIndex].rt}%</span>
            </div>
            
            <div style={{ borderTop: `1px solid ${P.dim}`, borderBottom: `1px solid ${P.dim}`, padding: "16px 0", marginBottom: 24 }}>
              <div style={{ fontSize: 14, fontWeight: 800, marginBottom: 8, textTransform: "uppercase" }}>
                {deck[currentIndex].genres.join(" / ")}
              </div>
            </div>
            
            {/* SYNOPSIS (Hebrew David Libre) */}
            <p className="hebrew-text" style={{ fontSize: 20, lineHeight: 1.4, marginBottom: 40, minHeight: 80 }}>
              {deck[currentIndex].synopsis}
            </p>

            {/* BUTTONS */}
            <div style={{ display: "flex", gap: 16 }}>
              <button className="card-btn pass" onClick={() => handleSwipe('left')}>PASS ✕</button>
              <button className="card-btn keep" onClick={() => handleSwipe('right')}>KEEP ♥</button>
            </div>
          </div>
        </div>
      )}

      {/* STEP: FINAL ROUND */}
      {step === "FINAL_ROUND" && (
        <div className="pop-in" style={{ width: "100%", maxWidth: 900 }}>
          <h2 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 48, textAlign: "center", marginBottom: 10 }}>The Final Cut</h2>
          <p style={{ textAlign: "center", marginBottom: 40, color: P.dim }}>You kept {likedMovies.length} movies. Choose your ultimate winner.</p>
          
          {likedMovies.length === 0 ? (
            <div style={{ textAlign: "center" }}>
              <p style={{ fontSize: 20, marginBottom: 30 }}>You passed on everything! Tough crowd.</p>
              <button className="primary-btn" onClick={resetApp}>Start Over</button>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 20 }}>
              {likedMovies.map(movie => (
                <div 
                  key={movie.id} onClick={() => { setWinner(movie); setStep("WINNER"); }}
                  style={{ background: P.card, color: P.ink, padding: 24, cursor: "pointer", borderRadius: 8, transition: "transform 0.2s" }}
                  onMouseOver={(e) => { e.currentTarget.style.transform = "translateY(-5px)"; }}
                  onMouseOut={(e) => { e.currentTarget.style.transform = "translateY(0)"; }}
                >
                  <h3 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 32, marginBottom: 10, lineHeight: 1, color: P.primary }}>{movie.movie}</h3>
                  <p style={{ fontSize: 12, textTransform: "uppercase", fontWeight: 800 }}>{movie.year} • IMDb {movie.imdb}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* STEP: WINNER */}
      {step === "WINNER" && winner && (
        <div className="pop-in" style={{ width: "100%", maxWidth: 600, textAlign: "center" }}>
          <div style={{ fontSize: 14, color: P.primary, fontWeight: 800, letterSpacing: "3px", textTransform: "uppercase", marginBottom: 20 }}>
            Tonight's Feature Presentation
          </div>
          
          <div style={{ background: P.card, color: P.ink, padding: "60px 40px", marginBottom: 40, borderRadius: 8 }}>
            <h2 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 72, lineHeight: 0.9, marginBottom: 20, color: P.primary }}>
              {winner.movie}
            </h2>
            <div style={{ fontSize: 18, marginBottom: 30, fontWeight: 800 }}>{winner.year} | {winner.runtime} MIN</div>
            <p className="hebrew-text" style={{ fontSize: 22, lineHeight: 1.5, borderTop: "2px solid #000", paddingTop: 20 }}>
              {winner.synopsis}
            </p>
          </div>

          <button className="primary-btn" onClick={resetApp}>SPIN AGAIN</button>
        </div>
      )}

    </div>
  );
}