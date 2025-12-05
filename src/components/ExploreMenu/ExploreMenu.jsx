import React, { useEffect } from "react";
import { menu_list } from "../../assets/frontend_assets/assets";

/* ============================================================
   RESPONSIVE + POLISHED EXPLORE MENU STYLES
   ============================================================ */
const exploreMenuStyles = `
.explore-menu {
  display: flex;
  flex-direction: column;
  gap: 22px;
  padding: 50px 20px;
  background: linear-gradient(135deg, #fff8f8 0%, #ffffff 50%, #fff0f0 100%);
  border-radius: 20px;
  margin: 40px 0;
}

/* Heading */
.explore-menu h2 {
  font-weight: 700;
  text-align: center;
  font-size: max(2.5vw, 30px);
  background: linear-gradient(45deg, #1f1f1f, #ff4d4f);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* Description text */
.explore-menu-text {
  max-width: 60%;
  text-align: center;
  line-height: 1.7;
  color: #676767;
  font-size: max(1.1vw, 16px);
  margin: 0 auto;
}

/* Menu list container */
.explore-menu-list {
  margin-top: 30px;
  display: flex;
  justify-content: center;
  gap: 32px;
  padding: 0 20px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
}
.explore-menu-list::-webkit-scrollbar {
  display: none;
}

/* Each item */
.explore-menu-list-item {
  scroll-snap-align: center;
  text-align: center;
  cursor: pointer;
  transition: 0.3s ease;
}
.explore-menu-list-item:hover {
  transform: translateY(-5px);
}

/* Menu item image */
.explore-menu-list-item img {
  width: 8vw;
  min-width: 85px;
  max-width: 130px;
  border-radius: 50%;
  transition: 0.3s ease;
  border: 3px solid transparent;
  background: linear-gradient(white, white) padding-box,
              linear-gradient(45deg, #ff4d4f, #ff8a3c) border-box;
}

/* Hover and active effects */
.explore-menu-list-item:hover img {
  transform: scale(1.1);
  box-shadow: 0 8px 22px rgba(255, 99, 71, 0.4);
}

.explore-menu-list-item img.active {
  border: 3px solid #ff4d4f;
  box-shadow: 0 8px 22px rgba(255, 99, 71, 0.5);
}

/* Category name */
.explore-menu-list-item p {
  margin-top: 10px;
  font-size: max(1.3vw, 15px);
  color: #777;
  font-weight: 500;
  transition: 0.3s ease;
}

.explore-menu-list-item:hover p,
.explore-menu-list-item.active p {
  color: #ff4d4f;
  font-weight: 600;
}

/* Divider */
.explore-menu hr {
  margin: 10px auto;
  height: 2px;
  width: 90%;
  background: #e2e2e2;
  border: none;
}


/* ============================================================
   RESPONSIVENESS 
============================================================ */

/* Tablets & Smaller Laptops */
@media (max-width: 1050px) {
  .explore-menu-text {
    max-width: 80%;
  }
  .explore-menu-list {
    gap: 22px;
  }
}

/* Large Phones */
@media (max-width: 750px) {
  .explore-menu {
    padding: 40px 10px;
  }

  .explore-menu-text {
    max-width: 95%;
    font-size: 15px;
  }

  .explore-menu-list {
    gap: 18px;
    margin-top: 20px;
  }

  .explore-menu-list-item img {
    width: 90px;
  }

  .explore-menu-list-item p {
    font-size: 14px;
  }
}

/* Small Phones */
@media (max-width: 520px) {
  .explore-menu {
    padding: 30px 8px;
  }

  .explore-menu h2 {
    font-size: 24px;
  }

  .explore-menu-list {
    gap: 14px;
  }

  .explore-menu-list-item img {
    min-width: 70px;
    max-width: 95px;
  }

  .explore-menu-list-item p {
    font-size: 13px;
  }
}

/* Small phones (320px width) */
@media (max-width: 380px) {
  .explore-menu-list-item img {
    min-width: 60px;
  }
  .explore-menu-list-item p {
    font-size: 12px;
  }
}
`;

const ensureExploreMenuStyles = () => {
  if (typeof document === "undefined") return;
  if (document.getElementById("explore-menu-inline-styles")) return;
  const style = document.createElement("style");
  style.id = "explore-menu-inline-styles";
  style.innerHTML = exploreMenuStyles;
  document.head.appendChild(style);
};

const ExploreMenu = ({ category, setCategory }) => {

  useEffect(() => {
    ensureExploreMenuStyles();
  }, []);

  return (
    <div className="explore-menu" id="explore-menu">
      <h2>Explore Our Menu</h2>

      <p className="explore-menu-text">
        Choose from a diverse menu featuring delicious dishes crafted with fresh
        ingredients and culinary expertise. Our mission is to satisfy your
        cravings and elevate your dining experience — one meal at a time.
      </p>

      <div className="explore-menu-list">
        {menu_list.map((item, index) => (
          <div
            key={index}
            className="explore-menu-list-item"
            onClick={() =>
              setCategory((prev) => (prev === item.menu_name ? "All" : item.menu_name))
            }
          >
            <img
              src={item.menu_image}
              className={category === item.menu_name ? "active" : ""}
              alt=""
            />
            <p>{item.menu_name}</p>
          </div>
        ))}
      </div>

      <hr />
    </div>
  );
};

export default ExploreMenu;
