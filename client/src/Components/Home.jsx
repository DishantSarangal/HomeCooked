import React from 'react';
import './Home.css';
import cornerImg from './Photos/1cdd6ede566b90f9ae000459779377a8 (1).png';
import pastaImg from './Photos/salad.png';
import thaliImg from './Photos/Thali.png';
import momoImg from './Photos/momo.png';
import biryaniImg from './Photos/biryani.png';
import bowlImg from './Photos/bowl.png';
import golImg from './Photos/samosa.png';
import chefImg from './Photos/chefs.png';

const menuItems = [

  { id: 1, name: "Salad", image: pastaImg },
  { id: 2, name: "Thai", image: thaliImg },
  { id: 3, name: "Chinese", image: momoImg },
  { id: 4, name: "Biryani", image: biryaniImg },
  { id: 5, name: "Chicken", image: bowlImg },
  { id: 6, name: "Street Food", image: golImg },
];

const filters = ["Vegetarian", "Non-Veg", "Vegan", "Snacks", "Desserts"];

function Home() {
  return (
    <div>
      {/* HERO SECTION */}
      <div className="hero-container">
        <div className="hero-content">
          <h4 className="hero-subheading">THE SPECIAL TASTE</h4>
          <h1 className="hero-heading">Get Your Own Bite of Satisfaction</h1>
          <p className="hero-description">
            Satisfy any craving with our selection of wholesome, home-cooked meals and irresistible sweet treats. Every dish is prepared with passion, ensuring that each bite you take is a memorable one.
          </p>
          <button className="hero-button">Order Now</button>
        </div>

        <div className="hero-image-container">
          <img src="https://i.pinimg.com/736x/b3/5c/88/b35c88e2144e0f3b0a3cb8922956baad.jpg" alt="Hero 1" className="hero-image img-1" />
          <img src="https://i.pinimg.com/1200x/4a/f2/05/4af205d49fed2c4c9d8da12e97ba439f.jpg" alt="Hero 2" className="hero-image img-2" />
          <img src="https://i.pinimg.com/736x/70/51/ef/7051efe40b88f703246ceb811649fb40.jpg" alt="Hero 3" className="hero-image img-3" />
        </div>
      </div>

      {/* FOOD SECTION */}
      <div className="food-container">
        <div className="food-card">
          <div className="badge top-seller">Top Seller</div>
          <img src="https://i.pinimg.com/736x/c8/6f/53/c86f5307bc65a55df046ebdb0a9f7595.jpg" alt="Chicken Kem Hanh" className="food-image" />
          <h3>Chicken Kem Hanh</h3>
          <p>Korem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          <button className="arrow-btn">→</button>
        </div>

        <div className="food-card">
          <div className="badge top-seller">Top Seller</div>
          <img src="https://i.pinimg.com/736x/c8/6f/53/c86f5307bc65a55df046ebdb0a9f7595.jpg" alt="Chicken Kem Hanh" className="food-image" />
          <h3>Chicken Kem Hanh</h3>
          <p>Korem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          <button className="arrow-btn">→</button>
        </div>

        <div className="member-card">
          <h2>Become a <span>member</span></h2>
          <p>Korem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          <button className="explore-btn">Explore</button>
        </div>

        <img src={cornerImg} alt="Corner Decoration" className="corner-image" />

        <div className="promo-section">
          <div className="promo-card">
            <h2>Explore Our <span>Full Menu</span></h2>
            <p>From savory classics to sweet delights, discover a world of flavor crafted with the freshest ingredients. There's something for everyone to enjoy.</p>
            <button className="promo-button">View Full Menu</button>
          </div>
        </div>
      </div>

      {/* CHEFS SECTION */}
      <div className="chefs-section">
        <h2 className="chefs-title">Meet the Chefs</h2>
        <div className="chefs-container">
          <div className="chef-card">
            <img src="https://i.pinimg.com/736x/a5/d7/fc/a5d7fc76d30df872987a9e4e7a054c39.jpg" alt="Chef 1" className="chef-image" />
            <h3>Raj Singh</h3>
            <p>Cooking for 15 years, specializes in Punjabi food.</p>
            <span className="specialty">Punjabi Cuisine</span>
          </div>
          <div className="chef-card">
            <img src="https://i.pinimg.com/736x/91/53/d7/9153d7fcd10bb3f07b5a97d6b8c2c55b.jpg" alt="Chef 2" className="chef-image" />
            <h3>Anita Sharma</h3>
            <p>Passionate about South Indian flavors for 12 years.</p>
            <span className="specialty">South Indian Cuisine</span>
          </div>
          <div className="chef-card">
            <img src="https://i.pinimg.com/736x/64/4a/46/644a46ff02d8794dc56b8d8db34a16c6.jpg" alt="Chef 3" className="chef-image" />
            <h3>Mohammed Iqbal</h3>
            <p>Expert in Mughlai dishes for over 18 years.</p>
            <span className="specialty">Mughlai Cuisine</span>
          </div>
          <div className="chef-card">
            <img src="https://i.pinimg.com/736x/64/4a/46/644a46ff02d8794dc56b8d8db34a16c6.jpg" alt="Chef 3" className="chef-image" />
            <h3>Richa Malhotra</h3>
            <p>Expert in Thai dishes for over 12 years.</p>
            <span className="specialty">Thai Cuisine</span>
          </div>
          <div className="chef-card">
            <img src="https://i.pinimg.com/736x/fc/0c/72/fc0c72d60d82f3efdc6921b8b3a8df09.jpg" alt="Chef 4" className="chef-image" />
            <h3>Sunita Verma</h3>
            <p>Specializing in fusion and continental dishes.</p>
            <span className="specialty">Fusion Cuisine</span>
          </div>
        </div>
      </div>

      {/* DAILY MENU BOARD SECTION */}
      <div className="menu-container">
        <h2 className="menu-title">Daily Menu Board</h2>
        <div className="menu-filters">
          {filters.map((filter, index) => (
            <button key={index}>{filter}</button>
          ))}
        </div>
        <div className="menu-board">
          {menuItems.map((item) => (
            <div className="menu-item-2" key={item.id}>
              <img src={item.image} alt={item.name} />
              <p>{item.name}</p>
            </div>
          ))}
        </div>
      </div>
      <div style={{ backgroundColor: '#1a1a1a', padding: '5px 0' }}>
        <div className="row-container">
          {/* --- BOX 1 --- */}
          <section className="section">
            <h2 className="section-title">Why Home-Cooked?</h2>
            <ul className="section-list">
              <li>
                <div className="list-item-icon">🍃</div>
                <div className="list-item-content">
                  <h4 className="list-item-heading">Hygienic & Fresh</h4>
                  <p className="list-item-para">Clean kitchens and fresh, quality ingredients.</p>
                </div>
              </li>
              <li>
                <div className="list-item-icon">❤️</div>
                <div className="list-item-content">
                  <h4 className="list-item-heading">Made with Love</h4>
                  <p className="list-item-para">Cooked with passion by dedicated local chefs.</p>
                </div>
              </li>
              <li>
                <div className="list-item-icon">💰</div>
                <div className="list-item-content">
                  <h4 className="list-item-heading">Affordable & Filling</h4>
                  <p className="list-item-para">Great taste and great portions that satisfy.</p>
                </div>
              </li>
            </ul>
          </section>

          {/* --- BOX 2 --- */}
          <section className="section">
            <h2 className="section-title">How It Works</h2>
            <ul className="section-list">
              <li>
                <div className="list-item-icon">📍</div>
                <div className="list-item-content">
                  <h4 className="list-item-heading">Enter Your Location</h4>
                  <p className="list-item-para">Let us know where you are to find nearby chefs.</p>
                </div>
              </li>
              <li>
                <div className="list-item-icon">🧾</div>
                <div className="list-item-content">
                  <h4 className="list-item-heading">Browse Today's Menus</h4>
                  <p className="list-item-para">See what's fresh and available for you right now.</p>
                </div>
              </li>
              <li>
                <div className="list-item-icon">🏠</div>
                <div className="list-item-content">
                  <h4 className="list-item-heading">Order & Enjoy at Home</h4>
                  <p className="list-item-para">Get delicious, home-cooked food delivered.</p>
                </div>
              </li>
            </ul>
          </section>

          {/* --- BOX 3 --- */}
          <section className="section">
            <h2 className="section-title">Customer Reviews</h2>
            <ul className="section-list">
              <li>
                <div className="list-item-icon">⭐</div>
                <div className="list-item-content">
                  <h4 className="list-item-heading">Chef & Dish Ratings</h4>
                  <p className="list-item-para">See what’s best by checking honest ratings.</p>
                </div>
              </li>
              <li>
                <div className="list-item-icon">🔄</div>
                <div className="list-item-content">
                  <h4 className="list-item-heading">Trusted by Many</h4>
                  <p className="list-item-para">We highlight repeat customers who love our food.</p>
                </div>
              </li>
            </ul>
          </section>
        </div>
      </div>
      <div style={{ backgroundColor: '#1a1a1a', padding: '40px 0' }}>
        <div className="chef-section">

          {/* Left side image */}
          <div className="chef-image-side">
            <img src={chefImg} alt="Chef" />
          </div>

          {/* Right side beige container */}
          <div className="chef-cta-container">
            <div className="chef-cta-content">
              <h2>"Transform Your Passion for Cooking into a Successful Enterprise"</h2>
              <p>
                Bring the flavors you love to create into the homes of eager customers. Whether it’s a cherished family recipe or a modern culinary masterpiece, your kitchen can become the heart of a thriving business. Build your brand, grow your following, and turn every dish into an opportunity for success.
              </p>
              <button>Start Selling Your Meals</button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Home;