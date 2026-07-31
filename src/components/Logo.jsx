function Logo() {
  return (
    <div className="logo-container">
      <svg width="70" height="70" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Outer circle - primary teal */}
        <circle cx="100" cy="100" r="92" stroke="#14b8a6" strokeWidth="8" opacity="0.9"/>
        
        {/* Medical Cross - primary */}
        <g>
          {/* Cross vertical bar */}
          <rect x="72" y="35" width="56" height="40" fill="#14b8a6" rx="5"/>
          {/* Cross horizontal bar */}
          <rect x="60" y="55" width="80" height="25" fill="#14b8a6" rx="4"/>
          {/* Heartbeat line on cross */}
          <path d="M 80 75 L 92 75 L 100 62 L 115 88 L 130 75" stroke="white" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        </g>
        
        {/* City buildings silhouette */}
        <g fill="#003d5c" opacity="0.95">
          {/* Left building */}
          <rect x="42" y="110" width="24" height="60" rx="2"/>
          {/* Center-left building */}
          <rect x="72" y="100" width="20" height="70" rx="2"/>
          {/* Center-right building */}
          <rect x="105" y="105" width="22" height="65" rx="2"/>
          {/* Right building */}
          <rect x="138" y="115" width="20" height="55" rx="2"/>
        </g>
        
        {/* Protective hands */}
        <g fill="none" stroke="#003d5c" strokeWidth="6" opacity="0.9" strokeLinecap="round">
          <path d="M 35 145 Q 28 165 48 175"/>
          <path d="M 165 145 Q 172 165 152 175"/>
        </g>
      </svg>
      <div className="logo-text-section">
        <span className="logo-text">CityCare</span>
        <span className="logo-subtext">Hospital</span>
      </div>
    </div>
  );
}

export default Logo;
