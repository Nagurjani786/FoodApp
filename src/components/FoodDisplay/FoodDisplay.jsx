import React, { useContext, useEffect } from "react";
import { StoreContext } from "../../context/StoreContext";
import Fooditem from "../Fooditem/Fooditem";

/* =======================================================
   IMPROVED RESPONSIVE STYLES + GRID OPTIMIZATION
======================================================= */
const foodDisplayStyles = `
.food-display {
  margin-top: 40px;
  padding: 10px 5px;
}

.food-display h2 {
  font-size: max(2.2vw, 24px);
  font-weight: 700;
  margin-bottom: 25px;
  background: linear-gradient(45deg, #1f1f1f, #ff4d4f);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-align: left;
}

/* Responsive Grid */
.food-display-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 28px;
  row-gap: 38px;
  align-items: start;
  padding: 5px;
}

/* -----------------------------------
      RESPONSIVE BREAKPOINTS
------------------------------------*/

/* Large Tablets */
@media (max-width: 1024px) {
  .food-display-list {
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 25px;
  }

  .food-display h2 {
    font-size: 26px;
  }
}

/* Tablets & Large Phones */
@media (max-width: 768px) {
  .food-display {
    margin-top: 30px;
  }

  .food-display-list {
    grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
    gap: 22px;
  }

  .food-display h2 {
    text-align: center;
    font-size: 24px;
  }
}

/* Small Phones */
@media (max-width: 480px) {
  .food-display {
    padding: 0 8px;
  }

  .food-display-list {
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 18px;
  }

  .food-display h2 {
    font-size: 20px;
    text-align: center;
  }
}

/* Extra Small Devices (320px width) */
@media (max-width: 360px) {
  .food-display-list {
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
    gap: 15px;
  }

  .food-display h2 {
    font-size: 18px;
  }
}
`;

const ensureFoodDisplayStyles = () => {
  if (typeof document === "undefined") return;
  if (document.getElementById("food-display-inline-styles")) return;

  const style = document.createElement("style");
  style.id = "food-display-inline-styles";
  style.innerHTML = foodDisplayStyles;
  document.head.appendChild(style);
};

const FoodDisplay = ({ category }) => {
  const { food_list } = useContext(StoreContext);

  useEffect(() => {
    ensureFoodDisplayStyles();
  }, []);

  return (
    <div className="food-display" id="food-display">
      <h2>Top dishes near you</h2>

      <div className="food-display-list">
        {food_list.map((item, index) => {
          if (category === "All" || category === item.category) {
            return (
              <Fooditem
                key={item._id || index}
                id={item._id}
                name={item.name}
                price={item.price}
                description={item.description}
                image={item.image}
              />
            );
          }
        })}
      </div>
    </div>
  );
};

export default FoodDisplay;
