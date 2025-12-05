import React, { useEffect } from 'react'

const headerStyles = `
.header{
    height: clamp(280px, 34vw, 520px);
    margin: 30px auto;
    background-image: url('/header_img.png');
    background-size: cover;
    background-position: center;
    border-radius: 24px;
    overflow: hidden;
    position: relative;
    box-shadow: 0 20px 60px rgba(255,99,71,0.2);
}

.header::before{
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(90deg, rgba(0,0,0,0.75) 0%, rgba(255,99,71,0.3) 55%, rgba(255,138,60,0.2) 100%);
    pointer-events: none;
}

.header::after{
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.4) 100%);
    pointer-events: none;
}

.header-contents{
    position: absolute;
    display: flex;
    flex-direction: column;
    align-items: start;
    gap:1.5vw;
    max-width: 50%;
    bottom: 10%;
    left: 6vw;
    animation: slideInLeft 1s ease-out;
    z-index: 2;
}

.header-contents h2{
    font-weight: 700;
    color :white;
    font-size: max(4.5vw,22px);
    text-shadow: 2px 2px 8px rgba(0,0,0,0.5);
    line-height: 1.2;
}

.header-contents p{
    color: rgba(255,255,255,0.9);
    font-size: max(1vw,16px);
    text-shadow: 1px 1px 4px rgba(0,0,0,0.5);
    line-height: 1.5;
}

.header-contents button{
    border: none;   
    background: linear-gradient(135deg, #ff4d4f, #ff8a3c);
    color: white;
    font-weight: 600;   
    font-size: max(1vw,15px);
    border-radius: 50px;
    cursor: pointer;
    padding: 1vw 2.3vw;
    transition: all 0.3s ease;
    box-shadow: 0 8px 25px rgba(255,99,71,0.4);
    text-shadow: 1px 1px 2px rgba(0,0,0,0.2);
}

.header-contents button:hover{
    transform: translateY(-2px);
    box-shadow: 0 12px 35px rgba(255,99,71,0.6);
}

@keyframes slideInLeft {
    from { 
        opacity: 0; 
        transform: translateX(-50px); 
    }
    to { 
        opacity: 1; 
        transform: translateX(0); 
    }
}

@media (max-width: 1050px) {
   
    .header-contents{
          max-width: 60%;   
    }
}

@media (max-width: 750px) {

    .header-contents{
          max-width: 100%;
          left: 5vw;   
    }
    .header-contents p{
        display: none;
    }
    .header-contents button{
        padding: 2vw 4vw;
    }
}
`

const ensureHeaderStyles = () => {
  if (typeof document === 'undefined') return
  if (document.getElementById('header-inline-styles')) return
  const style = document.createElement('style')
  style.id = 'header-inline-styles'
  style.innerHTML = headerStyles
  document.head.appendChild(style)
}

const Header = () => {

  useEffect(() => {
    ensureHeaderStyles()
  }, [])

  return (
    <div className='header'>
        <div className="header-contents">
            <h2>Order Your Food Here</h2>
            <p>Choose from a diverse menu featuring a delecatable aeear of dishes crafted with the ingredients and cilinary expertise. Our mission is to saftisfy your cravings and elevate your dinning experince. One delicious meal at a time</p>
            
        </div>
    </div>
  )
}

export default Header