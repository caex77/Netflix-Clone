import React from "react"
import './Footer.css'
import facebook_icon from '../../assets/facebook.png'
import twitter_icon from '../../assets/twitter-alt.png'
import instagram_icon from '../../assets/instagram.png'
import youtube_icon from '../../assets/youtube.png'

const Footer = () => {
    return (
        <div className="footer">
            <div className="footer-icons">
                <img src={facebook_icon} alt="facebook" />
                <img src={twitter_icon} alt="twitter" />
                <img src={instagram_icon} alt="instagram" />
                <img src={youtube_icon} alt="youtube" />
            </div>
            <ul>
                <li>Audio Description</li>
                <li>Help Centre</li>
                <li>Gift Cards</li>
                <li>Media Centre</li>
                <li>Investor Relations</li>
                <li>Jobs</li>
                <li>Movix Shop</li>
                <li>Terms of Use</li>
                <li>Privacy</li>
                <li>Legal Notices</li>
                <li>Cookie Preferences</li>             
                <li>Corporate Information</li>
                <li>Contact Us</li>                
                <li>Advert Choices</li>
            </ul>
            <p className="copyright-text">@ 1997 - 2025 Movix, Inc.</p>
        </div>
    )
}

export default Footer