import React, { useContext } from 'react'
import { StoreContext } from '../../context/StoreContext'
import { useNavigate } from 'react-router-dom'

const styles = {
  cart: {
    margin: '100px auto 0',
    maxWidth: '1100px',
    padding: '0 24px 80px'
  },
  cartItems: {
    background: '#fff',
    border: '1px solid #efefef',
    borderRadius: '12px',
    overflow: 'hidden',
    boxShadow: '0 8px 30px rgba(0,0,0,0.04)'
  },
  cartItemTitle: {
    display: 'grid',
    gridTemplateColumns: '1.2fr 2fr 1fr 1fr 1fr 0.6fr',
    alignItems: 'center',
    padding: '18px 28px',
    color: '#898989',
    fontSize: '14px',
    fontWeight: '600'
  },
  cartHr: {
    margin: '0',
    height: '1px',
    backgroundColor: '#f1f1f1',
    border: 'none'
  },
  cartItemsItem: {
    display: 'grid',
    gridTemplateColumns: '1.2fr 2fr 1fr 1fr 1fr 0.6fr',
    alignItems: 'center',
    padding: '22px 28px',
    gap: '12px',
    fontSize: '15px',
    color: '#272727',
    borderBottom: '1px solid #f4f4f4'
  },
  cartItemsItemLastChild: {
    borderBottom: 'none'
  },
  cartItemImage: {
    width: '64px',
    height: '64px',
    objectFit: 'cover',
    borderRadius: '8px',
    border: '1px solid #f3f3f3'
  },
  cartItemP: {
    margin: '0'
  },
  cross: {
    justifySelf: 'flex-start',
    width: '32px',
    height: '32px',
    borderRadius: '6px',
    border: '1px solid #d3d3d3',
    background: 'transparent',
    fontSize: '18px',
    color: '#5a5a5a',
    cursor: 'pointer',
    lineHeight: '1',
    display: 'grid',
    placeItems: 'center'
  },
  crossHover: {
    borderColor: '#ff6b2c',
    color: '#ff6b2c'
  },
  cartBottom: {
    marginTop: '60px',
    display: 'flex',
    flexWrap: 'wrap',
    gap: '28px',
    alignItems: 'flex-start'
  },
  cartTotal: {
    flex: '1 1 320px',
    border: '1px solid #efefef',
    borderRadius: '12px',
    padding: '28px',
    background: '#fff',
    boxShadow: '0 8px 30px rgba(0,0,0,0.04)'
  },
  cartPromocode: {
    flex: '1 1 320px',
    border: '1px solid #efefef',
    borderRadius: '12px',
    padding: '28px',
    background: '#fff',
    boxShadow: '0 8px 30px rgba(0,0,0,0.04)'
  },
  cartTotalH2: {
    margin: '0 0 20px'
  },
  cartTotalDetails: {
    display: 'flex',
    justifyContent: 'space-between',
    color: '#555',
    fontSize: '15px',
    margin: '12px 0'
  },
  cartTotalDetailsTotalRow: {
    fontSize: '17px',
    color: '#1f1f1f'
  },
  cartTotalButton: {
    marginTop: '20px',
    border: 'none',
    color: '#fff',
    background: 'linear-gradient(90deg,#ff8a3c,#ff5b2d)',
    width: '100%',
    padding: '14px 0',
    borderRadius: '6px',
    fontSize: '16px',
    cursor: 'pointer'
  },
  cartPromocodeP: {
    margin: '0 0 16px',
    color: '#555'
  },
  cartPromocodeInput: {
    display: 'flex',
    gap: '12px'
  },
  cartPromocodeInputInput: {
    flex: '1',
    padding: '12px 14px',
    border: '1px solid #e3e3e3',
    borderRadius: '6px',
    fontSize: '14px'
  },
  cartPromocodeInputButton: {
    border: 'none',
    borderRadius: '6px',
    padding: '0 18px',
    backgroundColor: '#1b1b1b',
    color: '#fff',
    fontWeight: '600',
    cursor: 'pointer'
  },
  mediaQuery: {
    '@media (max-width: 768px)': {
      cartItemsItem: {
        gridTemplateColumns: '1.4fr 2fr repeat(3,1fr)',
        fontSize: '13px'
      },
      cartItemTitle: {
        gridTemplateColumns: '1.4fr 2fr repeat(3,1fr)',
        fontSize: '13px'
      },
      cartItemImage: {
        width: '54px',
        height: '54px'
      },
      cartBottom: {
        flexDirection: 'column'
      }
    }
  }
}

const Cart = () => {

  const { cartItems, food_list, removeFromCart , getTotalAmount} = useContext(StoreContext);

  const navigate = useNavigate();

  return (
    <div style={styles.cart}>
      <div style={styles.cartItems}>
        <div style={styles.cartItemTitle}>
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <hr style={styles.cartHr} />
        {food_list.map((item, index) => {
          const quantity = cartItems[item._id] || 0;
          if (!quantity) return null;

          return (
            <div 
              style={{...styles.cartItemsItem, ...(index === food_list.length - 1 ? styles.cartItemsItemLastChild : {})}} 
              key={item._id || item.name}
            >
              <img src={item.image} alt={item.name} style={styles.cartItemImage} />
              <p style={styles.cartItemP}>{item.name}</p>
              <p style={styles.cartItemP}>₹{item.price.toFixed(2)}</p>
              <p style={styles.cartItemP}>{quantity}</p>
              <p style={styles.cartItemP}>₹{(item.price * quantity).toFixed(2)}</p>
              <button
                style={styles.cross}
                type='button'
                aria-label={`Remove ${item.name}`}
                onClick={() => removeFromCart(item._id)}
              >
                ×
              </button>
            </div>
          )
        })}
      </div>

      <div style={styles.cartBottom}>
        <div style={styles.cartTotal}>
          <h2 style={styles.cartTotalH2}>Cart Totals</h2>
          <div>
            <div style={styles.cartTotalDetails}>
              <p>Subtotal</p>
              <p>₹{getTotalAmount()}</p>
            </div>
            <hr style={styles.cartHr} />
            <div style={styles.cartTotalDetails}>
              <p>Delivery Fee</p>
              <p>₹{getTotalAmount() === 0 ? 0 : 2}</p>
            </div>
            <hr style={styles.cartHr} />
            <div style={{...styles.cartTotalDetails, ...styles.cartTotalDetailsTotalRow}}>
              <b>Total</b>
              <b>₹{getTotalAmount() === 0 ? 0 : getTotalAmount() + 2}</b>
            </div>
          </div>
          <button style={styles.cartTotalButton} onClick={()=>navigate("/place-order")}>Proceed to Checkout</button>
        </div>

        <div style={styles.cartPromocode}>
          <p style={styles.cartPromocodeP}>If you have a promo code, enter it here</p>
          <div style={styles.cartPromocodeInput}>
            <input type='text' placeholder='Enter your promo code' style={styles.cartPromocodeInputInput} />
            <button type='button' style={styles.cartPromocodeInputButton}>Submit</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart