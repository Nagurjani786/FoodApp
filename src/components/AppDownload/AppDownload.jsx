import React, { useState, useEffect } from "react";
import { assets } from "../../assets/frontend_assets/assets";

/* ==========================================================
      RESPONSIVE + IMPROVED UI STYLES
   ========================================================== */
const appDownloadStyles = `
/* Main Section */
.app-download {
  margin: 100px auto 0;
  padding: 60px 20px;
  max-width: 1200px;
  text-align: center;
  font-size: max(3vw, 22px);
  font-weight: 600;
  background: linear-gradient(135deg, #fff8f8 0%, #ffffff 50%, #fff0f0 100%);
  border-radius: 20px;
  position: relative;
  overflow: hidden;
}

/* Soft animated glow */
.app-download::before {
  content: "";
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: linear-gradient(45deg, transparent, rgba(255, 99, 71, 0.06), transparent);
  animation: shimmer 6s infinite linear;
}

.app-download p {
  background: linear-gradient(45deg, #1f1f1f, #ff4d4f);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin: 0;
  z-index: 1;
  position: relative;
}

/* Stores Container */
.app-download-platforms {
  margin-top: 40px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: max(2vw, 15px);
  flex-wrap: wrap;
  z-index: 1;
}

/* Store Images */
.app-download-platforms img {
  width: clamp(120px, 30vw, 200px);
  border-radius: 12px;
  cursor: pointer;
  transition: 0.3s ease;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
}

/* Hover effects only on devices with hover capability */
@media (hover: hover) {
  .app-download-platforms img:hover {
    transform: scale(1.06) translateY(-4px);
    box-shadow: 0 10px 30px rgba(255, 99, 71, 0.4);
  }
}

/* Animation */
@keyframes shimmer {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* ==========================================================
      RESPONSIVE BREAKPOINTS
   ========================================================== */

/* Large Tablets & Small Laptops */
@media (max-width: 1024px) {
  .app-download {
    padding: 50px 20px;
    font-size: max(3.5vw, 20px);
  }
}

/* Tablets */
@media (max-width: 768px) {
  .app-download {
    padding: 45px 18px;
  }
  .app-download-platforms img {
    width: clamp(110px, 35vw, 180px);
  }
}

/* Small Phones */
@media (max-width: 480px) {
  .app-download {
    padding: 35px 14px;
    border-radius: 15px;
    font-size: 18px;
  }
  .app-download p {
    font-size: 18px;
    line-height: 24px;
  }
  .app-download-platforms {
    gap: 16px;
  }
  .app-download-platforms img {
    width: clamp(100px, 45vw, 160px);
  }
}

/* Extra small devices (320px) */
@media (max-width: 360px) {
  .app-download {
    padding: 28px 12px;
  }
  .app-download p {
    font-size: 16px;
  }
  .app-download-platforms img {
    width: clamp(90px, 50vw, 140px);
  }
}
`;

/* Apply styles only once */
const ensureAppDownloadStyles = () => {
  if (typeof document === "undefined") return;
  if (document.getElementById("app-download-inline-styles")) return;

  const style = document.createElement("style");
  style.id = "app-download-inline-styles";
  style.innerHTML = appDownloadStyles;
  document.head.appendChild(style);
};

const AppDownload = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  useEffect(() => {
    ensureAppDownloadStyles();
  }, []);

  return (
    <div className="app-download" id="app-download">
      <p>
        For Better Experience Download <br /> Our App
      </p>

      <div className="app-download-platforms">
        {[assets.play_store, assets.app_store].map((img, index) => (
          <img
            key={index}
            src={img}
            alt="Download App"
            className={hoveredIndex === index ? "hovered" : ""}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          />
        ))}
      </div>
    </div>
  );
};

export default AppDownload;
