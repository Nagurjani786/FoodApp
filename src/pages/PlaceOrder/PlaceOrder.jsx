import React, { useContext, useEffect, useMemo, useState } from 'react'
import { StoreContext } from '../../context/StoreContext'

const styles = {
  placeOrder: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: '60px',
    marginTop: '80px',
    width: '100%'
  },

  /* LEFT SECTION */
  placeOrderLeft: {
    width: '50%',
    maxWidth: '600px'
  },
  placeOrderInput: {
    marginBottom: '15px',
    width: '100%',
    padding: '12px',
    border: '1px solid #e6e6e6',
    borderRadius: '6px',
    outlineColor: 'tomato'
  },
  title: {
    fontSize: '30px',
    fontWeight: '600',
    marginBottom: '30px'
  },
  multiFields: {
    display: 'flex',
    gap: '12px'
  },

  /* RIGHT SECTION (CART TOTALS) */
  placeOrderRight: {
    width: '50%',
    maxWidth: '650px'   // ⬅️ Increased width
  },

  cartTotalContainer: {
    background: '#ffffff',
    border: '1px solid #f2f2f2',
    borderRadius: '18px',
    padding: '40px',   // ⬅️ Increased padding
    width: '100%',
    boxShadow: '0 12px 30px rgba(0,0,0,0.08)'
  },

  cartTotalTitle: {
    fontSize: '28px',
    fontWeight: '700',
    marginBottom: '25px',
    borderBottom: '2px solid #ff6347',
    paddingBottom: '10px'
  },

  cartTotalRow: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '14px 0',
    fontSize: '18px'
  },

  cartTotalDivider: {
    border: '0.5px solid #ececec',
    margin: '10px 0'
  },

  totalAmountRow: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '18px 0',
    fontSize: '22px',
    fontWeight: '700'
  },

  paymentButton: {
    width: '100%',
    padding: '18px',
    fontSize: '18px',
    fontWeight: '700',
    marginTop: '28px',
    borderRadius: '12px',
    border: 'none',
    background: 'linear-gradient(135deg, #ff6347, #ff4757)',
    color: '#fff',
    cursor: 'pointer',
    boxShadow: '0 6px 18px rgba(255, 99, 71, 0.4)'
  }
}

const PlaceOrder = () => {

  const { getTotalAmount } = useContext(StoreContext)
  const [isRazorpayReady, setIsRazorpayReady] = useState(false)
  const totalAmount = useMemo(() => getTotalAmount(), [getTotalAmount])

  /* LOAD RAZORPAY SCRIPT */
  useEffect(() => {
    const scriptId = 'razorpay-checkout-js'
    if (document.getElementById(scriptId)) {
      setIsRazorpayReady(true)
      return
    }

    const script = document.createElement('script')
    script.id = scriptId
    script.src = 'https://checkout.razorpay.com/v1/checkout.js'
    script.onload = () => setIsRazorpayReady(true)
    script.onerror = () => setIsRazorpayReady(false)

    document.body.appendChild(script)
  }, [])

  /* PAYMENT FUNCTION */
  const handlePayment = () => {
    if (!window.Razorpay || !isRazorpayReady || totalAmount <= 0) return

    const options = {
      key: 'rzp_test_ioQq3JhLOeWxyd',
      amount: (totalAmount + 2) * 100,
      currency: 'INR',
      name: 'FoodApp Orders',
      description: 'Complete your FoodApp purchase',
      handler: (response) => {
        alert(`Payment successful! Payment ID: ${response.razorpay_payment_id}`)
      },
      theme: { color: '#f54748' }
    }

    new window.Razorpay(options).open()
  }

  return (
    <form style={styles.placeOrder}>
      
      {/* LEFT SIDE (ADDRESS FORM) */}
      <div style={styles.placeOrderLeft}>
        <p style={styles.title}>Delivery Information</p>

        <div style={styles.multiFields}>
          <input style={styles.placeOrderInput} type="text" placeholder="First Name" />
          <input style={styles.placeOrderInput} type="text" placeholder="Last Name" />
        </div>

        <input style={styles.placeOrderInput} type="email" placeholder="Email Address" />
        <input style={styles.placeOrderInput} type="text" placeholder="Street" />

        <div style={styles.multiFields}>
          <input style={styles.placeOrderInput} type="text" placeholder="City" />
          <input style={styles.placeOrderInput} type="text" placeholder="State" />
        </div>

        <div style={styles.multiFields}>
          <input style={styles.placeOrderInput} type="text" placeholder="Zip Code" />
          <input style={styles.placeOrderInput} type="text" placeholder="Country" />
        </div>

        <input style={styles.placeOrderInput} type="text" placeholder="Phone Number" />
      </div>

      {/* RIGHT SIDE (CART TOTALS BOX) */}
      <div style={styles.placeOrderRight}>
        <div style={styles.cartTotalContainer}>

          <h2 style={styles.cartTotalTitle}>Cart Totals</h2>

          <div style={styles.cartTotalRow}>
            <p>Subtotal</p>
            <p>₹{totalAmount}</p>
          </div>

          <hr style={styles.cartTotalDivider} />

          <div style={styles.cartTotalRow}>
            <p>Delivery Fee</p>
            <p>₹{totalAmount > 0 ? 2 : 0}</p>
          </div>

          <hr style={styles.cartTotalDivider} />

          <div style={styles.totalAmountRow}>
            <b>Total</b>
            <b>₹{totalAmount > 0 ? totalAmount + 2 : 0}</b>
          </div>

          <button
            type="button"
            style={styles.paymentButton}
            onClick={handlePayment}
            disabled={!isRazorpayReady || totalAmount <= 0}
          >
            {totalAmount <= 0 ? "Add items to pay" : "Proceed to Checkout"}
          </button>

        </div>
      </div>

    </form>
  )
}

export default PlaceOrder
