import "./Footer.css";
import instagramLogo from "./assets/ig.svg";
import facebookLogo from "./assets/fb.svg";
import twitterLogo from "./assets/x.png";

function Footer() {
  return (
    <div className="footer">
      <div className="lvl1">
        <h2>RecipeWorld</h2>
        <div className="links">
          <a href="/">Home</a>
          <a href="/">Recipes</a>
          <a href="/">About</a>
          <a href="/">Contact</a>
        </div>
      </div>
      <div className="lvl2">
        <span className="quote">
          Discover thousands of recipes from around the world. Learn to cook
          like a pro with step-by-step instructions and rich details.
        </span>
      </div>
      <div className="lvl3">
        <span className="copyright">
          &copy; 2025 RecipeWorld. All rights reserved.
        </span>
        <span className="social">
          <a href="https://instagram.com" target="_blank">
            <img src={instagramLogo} alt="instagram" />
          </a>
          <a href="https://facebook.com" target="_blank">
            <img src={facebookLogo} alt="facebook" />
          </a>
          <a href="https://twitter.com" target="_blank">
            <img src={twitterLogo} alt="twitter" />
          </a>
        </span>
      </div>
    </div>
  );
}

export default Footer;
