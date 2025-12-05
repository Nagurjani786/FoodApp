import React from 'react'
import { assets } from '../../assets/frontend_assets/assets'

const footerStyles = `
.footer{
    color: #d9d9d9;
    background-color: #323232;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 30px;
    padding: 60px 8vw 30px;
    margin-top: 100px;
}
.footer-content{
    width: min(1200px, 100%);
    display: grid;
    grid-template-columns: 2fr 1fr 1fr;
    gap: 60px;
}
.footer-content-left,.footer-content-center,.footer-content-right{
    display: flex;
    flex-direction: column;
    align-items: start;
    gap: 20px;
}
.footer-brand{
    font-size: 26px;
    font-weight: 700;
    color: #fff;
    letter-spacing: 0.5px;
    margin: 0;
}
.footer-brand span{
    color: #ff4d4f;
}
.footer-content-left li,.footer-content-center li,.footer-content-right li{
    list-style: none;
    margin-bottom: 10px;
    cursor: pointer;
}
.footer-content-center h2,.footer-content-right h2{
    color: white;
}
.footer-social-icons img{
    width:40px;
    margin-right: 15px ;
}
.footer hr{
    width: 100%;
    height: 1px;
    margin: 10px 0 0;
    background-color: rgba(255,255,255,0.2);
    border:none;
}

@media (max-width: 900px) {
    .footer-content{
        grid-template-columns: 1fr;
        gap: 40px;
    }
    .footer-content-left,.footer-content-center,.footer-content-right{
        width: 100%;
        align-items: center;
        text-align: center;
    }
    .footer-content-left p{
        text-align: center;
    }
    .footer-social-icons{
        display: flex;
        justify-content: center;
    }
}
`

const Footer = () => {
  return (
    <>
      <style>{footerStyles}</style>
      <div className='footer' id="footer">
        <div className='footer-content'>
            <div className="footer-content-left">
                <h2 className='footer-brand'>Foodie <span>Express</span></h2>

                <p>By continuing past this page, you agree to our Terms of Service, Cookie Policy, Privacy Policy and Content Policies. All trademarks are properties of their respective owners 2025 Jomato Ltd. All rights reserved.</p>
                    <div className='footer-social-icons'>
                    <img src={assets.facebook_icon} alt="" />
                    <img src={assets.twitter_icon} alt="" />
                    <img src={assets.linkedin_icon} alt="" />
                    
                </div>
            </div>
            <div className="footer-content-center">
                <h2>COMPANY</h2>
                <ul>
                    <li>Home</li>
                    <li>About us</li>
                    <li>Delivery</li>
                    <li>Privacy Policy</li>
                </ul>
            </div>
            <div className="footer-content-right">
                <h2>GET IN TOUCH</h2>
                <ul>
                    <li>+91 1234567889</li>
                    <li>contact@foodieExpress.com</li>                    
                </ul>
            </div>
        </div>
        <hr/>
        <p className='footer-copyright'>Copyright 2025 @FoodApp. All rights reserved</p>
      </div>
    </>
  )
}

export default Footer