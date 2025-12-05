import React, { useState, useEffect } from 'react'
import { assets } from '../../assets/frontend_assets/assets'

const loginPopupStyles = `
.login-popup{
    position: fixed;
    inset: 0;
    z-index: 100;
    width: 100%;
    height: 100%;
    background: radial-gradient(circle at top left, #0f9bff 0%, #001b4d 40%, #000b24 100%);
    display: flex;
    align-items: center;
    justify-content: center;
}

.login-popup-container{
    width: min(90vw, 420px);
    color: #e5f1ff;
    background: linear-gradient(145deg, rgba(0, 102, 255, 0.95), rgba(0, 204, 255, 0.9));
    display: flex;
    flex-direction: column;
    gap: 22px;
    padding: 40px 40px 32px;
    border-radius: 18px;
    font-size: 14px;
    box-shadow: 0 30px 80px rgba(0, 0, 0, 0.6);
    animation: fadeIn 0.35s ease;
    position: relative;
    overflow: hidden;
}

.login-popup-title{
    display: flex;
    justify-content: space-between;
    align-items: center;
    color: #e5f1ff;
}

.login-popup-title h2{
    margin: 0;
    font-size: 24px;
    font-weight: 700;
}

.login-popup-title img{
    width: 16px;
    cursor: pointer;
}

.login-popup-input{
    display: flex;
    flex-direction: column;
    gap: 20px;
}

.login-popup-input input{
    outline: none;
    border: none;
    border-bottom: 1px solid rgba(229, 241, 255, 0.6);
    border-radius: 0;
    padding: 8px 0;
    background-color: transparent;
    color: #e5f1ff;
}

.login-popup-input input::placeholder{
    color: rgba(229, 241, 255, 0.75);
}

.login-popup-password-hint{
    font-size: 12px;
    color: rgba(229, 241, 255, 0.8);
    margin-top: -16px;
}

.login-popup-forgot{
    margin-top: -6px;
    font-size: 12px;
    text-align: right;
}

.login-popup-forgot button{
    border: none;
    background: transparent;
    color: tomato;
    font-weight: 600;
    cursor: pointer;
    padding: 0;
}

.login-popup-forgot button:hover{
    text-decoration: underline;
}

.login-popup-input input:focus{
    border-color: #7ee0ff;
    box-shadow: 0 1px 0 0 #7ee0ff;
}

.login-popup-container button{
    border: none;
    padding: 12px;
    border-radius: 999px;
    color: #001331;
    background: linear-gradient(90deg, #00b4ff, #00e0ff);
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    letter-spacing: 1.6px;
    text-transform: uppercase;
}

.login-popup-container button:hover{
    box-shadow: 0 0 20px rgba(0, 224, 255, 0.65);
}

.login-popup-condition{
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-top: -10px;
    font-size: 12px;
    line-height: 1.4;
    color: rgba(229, 241, 255, 0.85);
}

.login-popup-condition input{
    margin-top: 0;
}

.login-popup-error{
    color: #ffd5d5;
    font-size: 13px;
    margin: -4px 0 4px;
}

.login-popup-bottom-text{
    text-align: center;
    margin-top: 12px;
}

.login-popup-bottom-text span{
    color: #7ee0ff;
    font-weight: 600;
    cursor: pointer;
}
`

const ensureLoginPopupStyles = () => {
  if (typeof document === 'undefined') return
  if (document.getElementById('login-popup-inline-styles')) return
  const style = document.createElement('style')
  style.id = 'login-popup-inline-styles'
  style.innerHTML = loginPopupStyles
  document.head.appendChild(style)
}

const DEFAULT_CREDENTIALS = {
  name: 'Demo User',
  email: 'user@example.com',
  password: 'password123',
}

const STORAGE_KEY = 'appCredentials'

const readStoredCredentials = () => {
  if (typeof window === 'undefined') return null
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : null
  } catch (error) {
    console.warn('Unable to parse saved credentials:', error)
    return null
  }
}

const LoginPopUp = ({ setShowLogin = () => {}, onLoginSuccess = () => {}, isBlocking = false }) => {
  const [currState, setCurrState] = useState('Login')
  const [storedCredentials, setStoredCredentials] = useState(() => readStoredCredentials() || DEFAULT_CREDENTIALS)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  })
  const [error, setError] = useState('')
  const [isPasswordVisible, setPasswordVisible] = useState(false)
  const [isResetMode, setIsResetMode] = useState(false)
  const [resetStep, setResetStep] = useState(1) // 1 = enter email, 2 = new password
  const [resetEmail, setResetEmail] = useState('')
  const [resetPassword, setResetPassword] = useState('')
  const [resetConfirm, setResetConfirm] = useState('')

  useEffect(() => {
    ensureLoginPopupStyles()
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleClose = () => {
    if (!isBlocking) {
      setShowLogin(false)
      setError('')
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    // Handle reset password flow separately
    if (isResetMode) {
      if (resetStep === 1) {
        const email = resetEmail.trim().toLowerCase()
        if (!email) {
          setError('Please enter your email.')
          return
        }
        if (email !== storedCredentials.email) {
          setError('No account found with this email.')
          return
        }
        setError('')
        setResetStep(2)
        return
      }

      const newPass = resetPassword.trim()
      const confirmPass = resetConfirm.trim()

      if (!newPass || !confirmPass) {
        setError('Please enter and confirm your new password.')
        return
      }
      if (newPass.length < 8) {
        setError('New password must be at least 8 characters long.')
        return
      }
      if (newPass !== confirmPass) {
        setError('New password and confirm password do not match.')
        return
      }

      const updated = { ...storedCredentials, password: newPass }
      if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
      }
      setStoredCredentials(updated)
      setError('Password updated! Please login with your new password.')
      setIsResetMode(false)
      setResetStep(1)
      setResetEmail('')
      setResetPassword('')
      setResetConfirm('')
      setCurrState('Login')
      return
    }

    if (currState === 'Sign Up') {
      if (!formData.name || !formData.email || !formData.password) {
        setError('Please complete all fields to create an account.')
        return
      }
      const normalizedEmail = formData.email.trim().toLowerCase()
      const normalizedPassword = formData.password.trim()

      if (normalizedPassword.length < 8) {
        setError('Password must be at least 8 characters long.')
        return
      }

      const newCredentials = {
        name: formData.name.trim(),
        email: normalizedEmail,
        password: normalizedPassword,
      }

      if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newCredentials))
      }
      setStoredCredentials(newCredentials)
      setError('Account created! Please login now.')
      setCurrState('Login')
      return
    }

    const normalizedEmail = formData.email.trim().toLowerCase()
    const normalizedPassword = formData.password.trim()

    if (!normalizedEmail || !normalizedPassword) {
      setError('Please enter both email and password.')
      return
    }

    if (normalizedPassword.length < 8) {
      setError('Password must be at least 8 characters long.')
      return
    }

    const isValid =
      normalizedEmail === storedCredentials.email &&
      normalizedPassword === storedCredentials.password

    if (isValid) {
      setError('')
      const profile = {
        name: storedCredentials.name || formData.name || 'Food Lover',
        email: normalizedEmail,
      }
      onLoginSuccess(profile)
      setShowLogin(false)
    } else {
      setError('Invalid email or password. Please try again.')
    }
  }

  return (
    <div className='login-popup'>
      <form className='login-popup-container' onSubmit={handleSubmit}>
        <div className='login-popup-title'>
          <h2>{isResetMode ? 'Reset Password' : currState}</h2>
          {!isBlocking && (
            <img onClick={handleClose} src={assets.cross_icon} alt='Close' />
          )}
        </div>

        <div className='login-popup-input'>
          {!isResetMode && currState !== 'Login' && (
            <input
              type='text'
              name='name'
              value={formData.name}
              onChange={handleChange}
              placeholder='Your Name'
            />
          )}
          {!isResetMode && (
            <>
              <input
                type='email'
                name='email'
                value={formData.email}
                onChange={handleChange}
                placeholder='Email ID'
                required
              />

              <input
                type={isPasswordVisible ? 'text' : 'password'}
                name='password'
                value={formData.password}
                onChange={handleChange}
                placeholder='Password'
                minLength={8}
                required
              />

              <p className='login-popup-password-hint'>Use at least 8 characters for a strong password.</p>
            </>
          )}

          {isResetMode && (
            <>
              {resetStep === 1 && (
                <input
                  type='email'
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  placeholder='Enter your registered Email ID'
                  required
                />
              )}

              {resetStep === 2 && (
                <>
                  <input
                    type={isPasswordVisible ? 'text' : 'password'}
                    value={resetPassword}
                    onChange={(e) => setResetPassword(e.target.value)}
                    placeholder='New Password'
                    minLength={8}
                    required
                  />

                  <input
                    type={isPasswordVisible ? 'text' : 'password'}
                    value={resetConfirm}
                    onChange={(e) => setResetConfirm(e.target.value)}
                    placeholder='Confirm New Password'
                    minLength={8}
                    required
                  />
                  <p className='login-popup-password-hint'>Password must be at least 8 characters and match.</p>
                </>
              )}
            </>
          )}
        </div>

        {error && <p className='login-popup-error'>{error}</p>}

        {!isResetMode && (
          <>
            <div className='login-popup-condition'>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <input 
                  type='checkbox' 
                  checked={isPasswordVisible}
                  onChange={(e) => setPasswordVisible(e.target.checked)}
                />
                <p>Show password</p>
              </div>

              {currState === 'Login' && (
                <button
                  type='button'
                  style={{
                    border: '1px solid rgba(229,241,255,0.8)',
                    background: 'linear-gradient(90deg, #00b4ff, #00e0ff)',
                    color: '#001331',
                    fontSize: 11,
                    fontWeight: 600,
                    padding: '6px 14px',
                    borderRadius: 999,
                    letterSpacing: 1,
                    cursor: 'pointer',
                    textTransform: 'uppercase',
                  }}
                  onClick={() => {
                    setIsResetMode(true)
                    setResetStep(1)
                    setError('')
                  }}
                >
                  Forgot password?
                </button>
              )}
            </div>

            <button type='submit'>{currState === 'Sign Up' ? 'Create Account' : 'Login'}</button>

            <div className='login-popup-bottom-text'>
              {currState === 'Login' ? (
                <p>
                  or <span onClick={() => setCurrState('Sign Up')}>Get Registered</span>
                </p>
              ) : (
                <p>
                  Already have an account?{' '}
                  <span onClick={() => setCurrState('Login')}>Login here</span>
                </p>
              )}
            </div>
          </>
        )}

        {isResetMode && (
          <>
            <button type='submit'>{resetStep === 1 ? 'Next' : 'Update Password'}</button>
            <div className='login-popup-bottom-text'>
              <p>
                Remember your password?{' '}
                <span
                  onClick={() => {
                    setIsResetMode(false)
                    setResetStep(1)
                    setResetEmail('')
                    setResetPassword('')
                    setResetConfirm('')
                    setError('')
                  }}
                >
                  Back to Login
                </span>
              </p>
            </div>
          </>
        )}
      </form>
    </div>
  )
}

export default LoginPopUp
