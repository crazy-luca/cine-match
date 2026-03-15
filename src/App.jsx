import { useState } from "react";

// ─── STYLES & CONFIG ─────────────────────────────────────────────────────────
const FONT_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Mona+Sans:wght@300;400;600;800&family=Instrument+Serif:ital@0;1&display=swap');

* { box-sizing: border-box; margin: 0; padding: 0; }

body {
  background-color: #141414;
  color: #FFFFFF;
  font-family: 'Mona Sans', sans-serif;
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
}

/* Animations for "Swiping" */
@keyframes swipeRight {
  to { transform: translateX(120%) rotate(15deg); opacity: 0; }
}
@keyframes swipeLeft {
  to { transform: translateX(-120%) rotate(-15deg); opacity: 0; }
}
@keyframes popIn {
  from { transform: scale(0.9); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}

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
}
.primary-btn:hover {
  transform: translateY(-2px);
  background-color: #ff5238;
}

.card-btn {
  border: 2px solid #000000;
  background: transparent;
  color: #000000;
  font-weight: 800;
  padding: 14px 24px;
  cursor: pointer;
  font-size: 16px;
  text-transform: uppercase;
  transition: all 0.2s;
  flex: 1;
}
.card-btn.keep:hover { background: #FF3A1A; color: #FFFFFF; border-color: #FF3A1A; }
.card-btn.pass:hover { background: #000000; color: #FFFFFF; }
`;

const P = {
  bg: "#141414",
  primary: "#FF3A1A",
  card: "#FFFFFF",
  ink: "#000000"
};

// ─── DATABASE (Sample) ───────────────────────────────────────────────────────
const MOVIES_DB = [
  // FUN
  { id: 1, title: "Pulp Fiction", genre: "Crime", mood: "fun", director: "Quentin Tarantino", runtime: 154, synopsis: "חייהם של שני רוצחים שכירים, מתאגרף, אשתו של גנגסטר ושני שודדים מצטלבים בלוס אנג'לס." },
  { id: 2, title: "The Big Lebowski", genre: "Comedy", mood: "fun", director: "Joel Coen", runtime: 117, synopsis: "ה'דוד', בטלן מלוס אנג'לס, מזוהה בטעות כמיליונר ומוצא את עצמו מסובך בחטיפה וסחיטה." },
  { id: 3, title: "Spider-Man: Into the Spider-Verse", genre: "Animation", mood: "fun", director: "Bob Persichetti", runtime: 117, synopsis: "מיילס מוראלס הופך לספיידרמן החדש ומגלה יקומים מקבילים עם גיבורי עכביש נוספים." },
  { id: 4, title: "Mad Max: Fury Road", genre: "Action", mood: "fun", director: "George Miller", runtime: 120, synopsis: "בעולם פוסט-אפוקליפטי מדברי, אישה מורדת ושורד בודד בורחים מעריץ צמא דם בקרב מכוניות אינסופי." },
  
  // DARK
  { id: 5, title: "Midsommar", genre: "Horror", mood: "dark", director: "Ari Aster", runtime: 148, synopsis: "זוג אמריקאי נוסע לפסטיבל אמצע הקיץ בשוודיה, שמהר מאוד הופך לכת מוזרה ואלימה." },
  { id: 6, title: "Fight Club", genre: "Drama", mood: "dark", director: "David Fincher", runtime: 139, synopsis: "פקיד מדוכא ויצרן סבונים כריזמטי מקימים מועדון קרב מחתרתי שיוצא משליטה." },
  { id: 7, title: "Blade Runner 2049", genre: "Sci-Fi", mood: "dark", director: "Denis Villeneuve", runtime: 164, synopsis: "בלייד ראנר צעיר חושף סוד עתיק שעלול להחריב את מה שנותר מהחברה." },
  { id: 8, title: "The Lighthouse", genre: "Horror", mood: "dark", director: "Robert Eggers", runtime: 109, synopsis: "שני שומרי מגדלור מאבדים את שפיותם על אי מבודד מול חופי ניו אינגלנד בסוף המאה ה-19." },
  
  // COZY
  { id: 9, title: "The Grand Budapest Hotel", genre: "Comedy", mood: "cozy", director: "Wes Anderson", runtime: 99, synopsis: "הרפתקאותיו של גוסטב ה., קונסיירז' אגדי במלון אירופאי מפורסם, ונער הלובי שהופך לחברו הקרוב." },
  { id: 10, title: "Amélie", genre: "Romance", mood: "cozy", director: "Jean-Pierre Jeunet", runtime: 122, synopsis: "מלצרית תמימה בפריז מחליטה לעזור לאנשים סביבה ומוצאת אהבה בדרך." },
  { id: 11, title: "Moonrise Kingdom", genre: "Comedy", mood: "cozy", director: "Wes Anderson", runtime: 94, synopsis: "שני ילדים בני 12 בורחים יחד לאי מבודד, וגורמים לכל העיירה לצאת בעקבותיהם." },
  { id: 12, title: "Before Sunrise", genre: "Romance", mood: "cozy", director: "Richard Linklater", runtime: 101, synopsis: "בחור אמריקאי ובחורה צרפתייה נפגשים ברכבת ומבלים לילה שלם של שיחות ברחובות וינה." },
  
  // MIND-BLOWING
  { id: 13, title: "The Matrix", genre: "Sci-Fi", mood: "mind-blowing", director: "The Wachowskis", runtime: 136, synopsis: "האקר מחשבים מגלה את טבעה האמיתי והמזעזע של המציאות שלנו ואת תפקידו במלחמה." },
  { id: 14, title: "Dune", genre: "Sci-Fi", mood: "mind-blowing", director: "Denis Villeneuve", runtime: 155, synopsis: "משפחת אצולה נשלחת לשלוט בכוכב הלכת המסוכן ביותר ביקום, שבו נמצא המשאב היקר מכל." },
  { id: 15, title: "Everything Everywhere All at Once", genre: "Sci-Fi", mood: "mind-blowing", director: "Daniels", runtime: 139, synopsis: "מהגרת סינית מבוגרת נסחפת להרפתקה מטורפת שבה עליה להציל את המולטיוורס." },
  { id: 16, title: "Eternal Sunshine of the Spotless Mind", genre: "Romance", mood: "mind-blowing", director: "Michel Gondry", runtime: 108, synopsis: "זוג מחליט למחוק אחד את השנייה מהזיכרון, אך מגלה שהאהבה עמוקה מהמוח." }
];

const MOODS = ["fun", "dark", "cozy", "mind-blowing"];

// ─── MAIN COMPONENT ──────────────────────────────────────────────────────────
export default function MovieTinder() {
  const [step, setStep] = useState(1); // 1: Mood, 2: Swipe, 3: Finalists, 4: Winner
  const [selectedMood, setSelectedMood] = useState(null);
  const [deck, setDeck] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [likedMovies, setLikedMovies] = useState([]);
  const [winner, setWinner] = useState(null);
  const [swipeDir, setSwipeDir] = useState(null); // 'left' or 'right'

  // --- ACTIONS ---
  const handleSelectMood = (mood) => {
    setSelectedMood(mood);
    const filtered = MOVIES_DB.filter(m => m.mood === mood);
    // Shuffle the deck for randomness
    setDeck(filtered.sort(() => Math.random() - 0.5));
    setCurrentIndex(0);
    setLikedMovies([]);
    setStep(2);
  };

  const handleSwipe = (direction) => {
    setSwipeDir(direction);
    
    setTimeout(() => {
      if (direction === 'right') {
        setLikedMovies(prev => [...prev, deck[currentIndex]]);
      }
      
      setSwipeDir(null);
      
      if (currentIndex < deck.length - 1) {
        setCurrentIndex(prev => prev + 1);
      } else {
        setStep(3); // Deck is empty, move to final round
      }
    }, 400); // Matches CSS animation duration
  };

  const handleChooseWinner = (movie) => {
    setWinner(movie);
    setStep(4);
  };

  const resetApp = () => {
    setStep(1);
    setSelectedMood(null);
    setWinner(null);
  };

  // --- RENDERERS ---
  return (
    <div style={{ minHeight: "100vh", padding: "40px 20px", display: "flex", flexDirection: "column", alignItems: "center" }}>
      <style>{FONT_CSS}</style>

      {/* GLOBAL HEADER */}
      <h1 style={{ 
        fontFamily: "'Instrument Serif', serif", fontSize: 48, color: P.primary, 
        marginBottom: 40, letterSpacing: "-1px", textAlign: "center" 
      }}>
        CINE-MATCH
      </h1>

      {/* STEP 1: CHOOSE MOOD */}
      {step === 1 && (
        <div className="pop-in" style={{ width: "100%", maxWidth: 600, textAlign: "center" }}>
          <h2 style={{ fontSize: 24, marginBottom: 40, fontWeight: 300 }}>What is your mood tonight?</h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            {MOODS.map(mood => (
              <button 
                key={mood} 
                onClick={() => handleSelectMood(mood)}
                style={{
                  background: P.card, color: P.ink, border: "none", padding: "40px 20px",
                  fontSize: 24, fontFamily: "'Instrument Serif', serif", fontStyle: "italic",
                  cursor: "pointer", transition: "transform 0.2s"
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

      {/* STEP 2: SWIPING */}
      {step === 2 && deck.length > 0 && (
        <div style={{ width: "100%", maxWidth: 450, position: "relative" }}>
          <div style={{ textAlign: "center", marginBottom: 20, color: "#666", fontSize: 14 }}>
            Movie {currentIndex + 1} of {deck.length}
          </div>
          
          <div 
            className={swipeDir === 'right' ? 'swipe-right' : swipeDir === 'left' ? 'swipe-left' : 'pop-in'}
            style={{ 
              background: P.card, color: P.ink, padding: "40px 30px", 
              boxShadow: "0 20px 50px rgba(0,0,0,0.5)" 
            }}
          >
            <div style={{ textTransform: "uppercase", fontSize: 12, fontWeight: 800, color: P.primary, marginBottom: 10, letterSpacing: "2px" }}>
              {deck[currentIndex].genre} • {deck[currentIndex].runtime} MIN
            </div>
            
            <h2 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 56, lineHeight: 1, marginBottom: 20, letterSpacing: "-1px" }}>
              {deck[currentIndex].title}
            </h2>
            
            <div style={{ borderTop: `2px solid ${P.ink}`, borderBottom: `2px solid ${P.ink}`, padding: "16px 0", marginBottom: 24 }}>
              <strong style={{ display: "block", fontSize: 12, textTransform: "uppercase", letterSpacing: "1px", marginBottom: 4 }}>Director</strong>
              <span style={{ fontSize: 18 }}>{deck[currentIndex].director}</span>
            </div>
            
            <p style={{ fontSize: 16, lineHeight: 1.6, marginBottom: 40 }}>
              {deck[currentIndex].synopsis}
            </p>

            <div style={{ display: "flex", gap: 16 }}>
              <button className="card-btn pass" onClick={() => handleSwipe('left')}>PASS ✕</button>
              <button className="card-btn keep" onClick={() => handleSwipe('right')}>KEEP ♥</button>
            </div>
          </div>
        </div>
      )}

      {/* STEP 3: FINAL ROUND */}
      {step === 3 && (
        <div className="pop-in" style={{ width: "100%", maxWidth: 900 }}>
          <h2 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 48, textAlign: "center", marginBottom: 10 }}>The Final Cut</h2>
          <p style={{ textAlign: "center", marginBottom: 40, color: "#888" }}>You kept {likedMovies.length} movies. Choose your ultimate winner.</p>
          
          {likedMovies.length === 0 ? (
            <div style={{ textAlign: "center" }}>
              <p style={{ fontSize: 20, marginBottom: 30 }}>You passed on everything! Tough crowd.</p>
              <button className="primary-btn" onClick={resetApp}>Start Over</button>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 20 }}>
              {likedMovies.map(movie => (
                <div 
                  key={movie.id} 
                  onClick={() => handleChooseWinner(movie)}
                  style={{ 
                    background: P.card, color: P.ink, padding: 24, cursor: "pointer",
                    transition: "transform 0.2s", border: "2px solid transparent"
                  }}
                  onMouseOver={(e) => { e.currentTarget.style.transform = "translateY(-5px)"; e.currentTarget.style.borderColor = P.primary; }}
                  onMouseOut={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.borderColor = "transparent"; }}
                >
                  <h3 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 32, marginBottom: 10, lineHeight: 1 }}>{movie.title}</h3>
                  <p style={{ fontSize: 12, textTransform: "uppercase", fontWeight: 800 }}>{movie.director}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* STEP 4: WINNER */}
      {step === 4 && winner && (
        <div className="pop-in" style={{ width: "100%", maxWidth: 600, textAlign: "center" }}>
          <div style={{ fontSize: 14, color: P.primary, fontWeight: 800, letterSpacing: "3px", textTransform: "uppercase", marginBottom: 20 }}>
            Tonight's Feature Presentation
          </div>
          
          <div style={{ background: P.card, color: P.ink, padding: "60px 40px", marginBottom: 40 }}>
            <h2 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 72, lineHeight: 0.9, marginBottom: 20 }}>
              {winner.title}
            </h2>
            <p style={{ fontSize: 18, marginBottom: 30 }}>Dir. {winner.director}</p>
            <p style={{ fontSize: 16, lineHeight: 1.6, borderTop: "2px solid #000", paddingTop: 20 }}>
              {winner.synopsis}
            </p>
          </div>

          <button className="primary-btn" onClick={resetApp}>SPIN AGAIN</button>
        </div>
      )}

    </div>
  );
}