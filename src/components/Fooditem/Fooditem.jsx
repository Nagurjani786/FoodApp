import React, { useContext, useEffect } from "react";
import { assets } from "../../assets/frontend_assets/assets";
import { StoreContext } from "../../context/StoreContext";

/* ============================================================
   UPDATED RESPONSIVE + UI IMPROVED STYLES
============================================================ */
const foodItemStyles = `
.food-item {
  width: 100%;
  border-radius: 15px;
  box-shadow: 0 8px 30px rgba(255,99,71,0.15);
  transition: all 0.3s ease;
  animation: fadeIn 0.8s ease;
  display: flex;
  flex-direction: column;
  background: linear-gradient(145deg, #ffffff 0%, #fff8f8 100%);
  border: 1px solid rgba(255,99,71,0.1);
  overflow: hidden;
  height: 420px;
}

.food-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 40px rgba(255,99,71,0.25);
}

/* Image Container */
.food-item-img-container {
  position: relative;
  height: 220px;
  overflow: hidden;
}

.food-item-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Add-to-cart button */
.add {
  width: 38px;
  position: absolute;
  bottom: 15px;
  right: 15px;
  border-radius: 50%;
  cursor: pointer;
  background: linear-gradient(135deg, #ff4d4f, #ff8a3c);
  transition: 0.3s ease;
  box-shadow: 0 4px 15px rgba(255,99,71,0.4);
}

.add:hover {
  transform: scale(1.08);
  box-shadow: 0 6px 20px rgba(255,99,71,0.6);
}

/* Counter container */
.food-item-count {
  position: absolute;
  bottom: 15px;
  right: 15px;
  display: flex;
  gap: 10px;
  align-items: center;
  padding: 8px 12px;
  border-radius: 50px;
  background: linear-gradient(135deg, #ffffff, #fff8f8);
  box-shadow: 0 4px 20px rgba(255,99,71,0.3);
  border: 1px solid rgba(255,99,71,0.2);
}

.food-item-count img {
  width: 30px;
  cursor: pointer;
  transition: transform 0.2s ease;
}

.food-item-count img:hover {
  transform: scale(1.15);
}

.food-item-count p {
  margin: 0;
  font-weight: 700;
  color: #ff4d4f;
}

/* Info Section */
.food-item-info {
  padding: 18px;
  display: flex;
  flex-direction: column;
  flex: 1;
  justify-content: space-between;
}

.food-item-name-rating {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.food-item-name-rating p {
  font-size: 20px;
  font-weight: 600;
  background: linear-gradient(45deg, #1f1f1f, #49557e);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.food-item-name-rating img {
  width: 70px;
}

.food-item-desc {
  font-size: 13px;
  color: #676767;
  margin: 8px 0;
  flex: 1;
}

.food-item-price {
  font-size: 22px;
  font-weight: 700;
  background: linear-gradient(45deg, #ff4d4f, #ff8a3c);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* Fade animation */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* ============================================================
   RESPONSIVENESS 
============================================================ */

/* Tablets */
@media (max-width: 1024px) {
  .food-item {
    height: 400px;
  }
  .food-item-image {
    height: 210px;
  }
}

/* Large Phones */
@media (max-width: 768px) {
  .food-item {
    height: 380px;
  }
  .food-item-image {
    height: 200px;
  }
  .food-item-name-rating p {
    font-size: 18px;
  }
  .food-item-price {
    font-size: 20px;
  }
}

/* Small Phones */
@media (max-width: 480px) {
  .food-item {
    height: 350px;
    border-radius: 12px;
  }
  .food-item-image {
    height: 180px;
  }
  .food-item-name-rating p {
    font-size: 16px;
  }
  .food-item-desc {
    font-size: 12px;
  }
  .food-item-price {
    font-size: 18px;
  }
  .add {
    width: 32px;
  }
  .food-item-count {
    gap: 8px;
    padding: 6px 10px;
  }
  .food-item-count img {
    width: 26px;
  }
  .food-item-count p {
    font-size: 14px;
  }
}

/* Extra Small Devices (320px) */
@media (max-width: 360px) {
  .food-item {
    height: 330px;
  }
  .food-item-image {
    height: 160px;
  }
  .food-item-name-rating p {
    font-size: 15px;
  }
  .food-item-price {
    font-size: 17px;
  }
}
`;

const ensureFoodItemStyles = () => {
  if (typeof document === "undefined") return;
  if (document.getElementById("food-item-inline-styles")) return;

  const style = document.createElement("style");
  style.id = "food-item-inline-styles";
  style.innerHTML = foodItemStyles;
  document.head.appendChild(style);
};

const Fooditem = ({ id, name, price, description, image }) => {
  const { cartItems, addToCart, removeFromCart } = useContext(StoreContext);

  useEffect(() => {
    ensureFoodItemStyles();
  }, []);

  return (
    <div className="food-item">
      <div className="food-item-img-container">
        <img className="food-item-image" src={image} alt="" />

        {!cartItems[id] ? (
          <img
            className="add"
            onClick={() => addToCart(id)}
            src={assets.add_icon_white}
            alt=""
          />
        ) : (
          <div className="food-item-count">
            <img
              onClick={() => removeFromCart(id)}
              src={assets.remove_icon_red}
              alt=""
            />
            <p>{cartItems[id]}</p>
            <img
              onClick={() => addToCart(id)}
              src={assets.add_icon_green}
              alt=""
            />
          </div>
        )}
      </div>

      <div className="food-item-info">
        <div className="food-item-name-rating">
          <p>{name}</p>
          <img src={assets.rating_starts} alt="" />
        </div>

        <p className="food-item-desc">{description}</p>

        <p className="food-item-price">₹{price}</p>
      </div>
    </div>
  );
};

export default Fooditem;
