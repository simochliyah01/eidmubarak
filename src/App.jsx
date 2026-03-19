import './App.css'
import { useState, useEffect } from 'react'

function Stars() {
  const stars = Array.from({ length: 25 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    top: Math.random() * 60,
    size: Math.random() * 3 + 1,
    delay: Math.random() * 3,
    duration: Math.random() * 2 + 2,
  }))

  return (
    <div className="stars">
      {stars.map(s => (
        <div
          key={s.id}
          className="star"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
          }}
        />
      ))}
    </div>
  )
}

function Particles() {
  const particles = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 8,
    duration: Math.random() * 4 + 5,
    size: Math.random() * 3 + 1,
  }))

  return (
    <div className="particles">
      {particles.map(p => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: `${p.left}%`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            width: p.size,
            height: p.size,
          }}
        />
      ))}
    </div>
  )
}

function Lantern({ style, width = 50, height = 130 }) {
  return (
    <div className="lantern" style={style}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} fill="none">
        <line x1={width/2} y1="0" x2={width/2} y2={height*0.23} stroke="#D4A853" strokeWidth="1"/>
        <ellipse cx={width/2} cy={height*0.22} rx="3" ry="4" fill="#D4A853"/>
        <path
          d={`M${width*0.24} ${height*0.27} Q${width*0.24} ${height*0.21} ${width/2} ${height*0.21} Q${width*0.76} ${height*0.21} ${width*0.76} ${height*0.27} L${width*0.76} ${height*0.65} Q${width*0.76} ${height*0.77} ${width/2} ${height*0.77} Q${width*0.24} ${height*0.77} ${width*0.24} ${height*0.65} Z`}
          fill="rgba(212,168,83,0.08)"
          stroke="#D4A853"
          strokeWidth="1.5"
        />
        <circle cx={width/2} cy={height*0.5} r="4" fill="rgba(240,212,138,0.25)" stroke="#D4A853" strokeWidth="0.5"/>
        <ellipse cx={width/2} cy={height*0.79} rx="5" ry="3" fill="#D4A853" opacity="0.5"/>
      </svg>
    </div>
  )
}

function Crescent() {
  return (
    <div className="crescent-area">
      <div className="crescent-glow" />
      <svg className="crescent-svg" viewBox="0 0 120 120" fill="none">
        <defs>
          <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F0D48A"/>
            <stop offset="50%" stopColor="#D4A853"/>
            <stop offset="100%" stopColor="#B8860B"/>
          </linearGradient>
        </defs>
        <path d="M60 10 A50 50 0 1 0 60 110 A35 35 0 1 1 60 10" fill="url(#goldGrad)"/>
        <polygon points="90,35 93,44 102,44 95,50 97,59 90,53 83,59 85,50 78,44 87,44" fill="url(#goldGrad)"/>
      </svg>
    </div>
  )
}

function Divider() {
  return (
    <div className="divider">
      <div className="divider-line" />
      <div className="divider-diamond" />
      <div className="divider-line" />
    </div>
  )
}

function Mosque() {
  return (
    <div className="mosque-area">
      <div className="mosque-glow" />
      <svg width="100%" height="280" viewBox="0 0 700 280" preserveAspectRatio="xMidYMax meet" fill="none">
        <path d="M250 280 L250 180 Q250 120 350 100 Q450 120 450 180 L450 280" fill="rgba(2,30,15,0.6)" stroke="rgba(212,168,83,0.3)" strokeWidth="1"/>
        <ellipse cx="350" cy="120" rx="60" ry="30" fill="rgba(2,30,15,0.5)" stroke="rgba(212,168,83,0.25)" strokeWidth="1"/>
        <rect x="180" y="100" width="22" height="180" fill="rgba(2,30,15,0.6)" stroke="rgba(212,168,83,0.25)" strokeWidth="0.8"/>
        <path d="M180 100 Q191 70 202 100" fill="rgba(2,30,15,0.5)" stroke="rgba(212,168,83,0.25)" strokeWidth="0.8"/>
        <circle cx="191" cy="75" r="3" fill="rgba(212,168,83,0.4)"/>
        <rect x="498" y="100" width="22" height="180" fill="rgba(2,30,15,0.6)" stroke="rgba(212,168,83,0.25)" strokeWidth="0.8"/>
        <path d="M498 100 Q509 70 520 100" fill="rgba(2,30,15,0.5)" stroke="rgba(212,168,83,0.25)" strokeWidth="0.8"/>
        <circle cx="509" cy="75" r="3" fill="rgba(212,168,83,0.4)"/>
        <path d="M220 280 L220 200 Q220 175 270 165 Q310 175 310 200 L310 280" fill="rgba(2,30,15,0.45)" stroke="rgba(212,168,83,0.2)" strokeWidth="0.8"/>
        <path d="M390 280 L390 200 Q390 175 440 165 Q480 175 480 200 L480 280" fill="rgba(2,30,15,0.45)" stroke="rgba(212,168,83,0.2)" strokeWidth="0.8"/>
        <path d="M325 280 L325 210 Q325 190 350 185 Q375 190 375 210 L375 280" fill="rgba(212,168,83,0.06)" stroke="rgba(212,168,83,0.2)" strokeWidth="0.8"/>
        <rect x="80" y="200" width="80" height="80" fill="rgba(2,30,15,0.35)"/>
        <path d="M80 200 Q120 180 160 200" fill="rgba(2,30,15,0.3)" stroke="rgba(212,168,83,0.15)" strokeWidth="0.5"/>
        <rect x="540" y="210" width="80" height="70" fill="rgba(2,30,15,0.35)"/>
        <path d="M540 210 Q580 190 620 210" fill="rgba(2,30,15,0.3)" stroke="rgba(212,168,83,0.15)" strokeWidth="0.5"/>
        <rect x="0" y="270" width="700" height="10" fill="rgba(2,30,15,0.5)"/>
      </svg>
    </div>
  )
}

function App() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setTimeout(() => setLoaded(true), 100)
  }, [])

  return (
    <div className={`app ${loaded ? 'loaded' : ''}`}>
      <Stars />
      <Particles />

      <div className="lanterns">
        <Lantern style={{ position: 'absolute', left: 40, top: 40 }} />
        <Lantern style={{ position: 'absolute', right: 40, top: 55 }} width={45} height={120} />
        <Lantern style={{ position: 'absolute', left: 150, top: 15 }} width={35} height={100} />
        <Lantern style={{ position: 'absolute', right: 160, top: 25 }} width={38} height={105} />
      </div>

      <div className="content">
        <Crescent />

        <div className="main-text fade-up" style={{ animationDelay: '0.3s' }}>
          <h1 className="eid-title">عيد مبارك سعيد</h1>
          <p className="eid-subtitle">تقبّل الله منّا ومنكم</p>
        </div>

        <Divider />

        <div className="family-section fade-up" style={{ animationDelay: '0.6s' }}>
          <h2 className="family-name">عائلة الشلباح </h2>
          <p className="greeting-text">
            تتمنى لكم عيداً مباركاً سعيداً
            <br />
            أعاده الله عليكم وعلى أحبابكم
            <br />
            بالخير واليُمن والبركات
          </p>
        </div>

        <Divider />

        <div className="bottom-dua fade-up" style={{ animationDelay: '0.9s' }}>
          كل عام وأنتم بخير
          <br />
          اللهم أعِدْه علينا أعواماً عديدة وأزمنة مديدة
        </div>
      </div>

      <Mosque />
    </div>
  )
}

export default App