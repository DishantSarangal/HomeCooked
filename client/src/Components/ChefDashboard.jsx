import React, { useState, useEffect, useRef } from 'react';
import './ChefDashboard.css';
import { Star } from 'lucide-react';

// --- Data with new, verified, high-quality images and ratings ---
const chefs = [
    {
        id: 1,
        name: "Vikram Rajput",
        title: "Master of North Indian Cuisine",
        rating: 4.8,
        // New, corrected avatar image
        avatar: "https://i.pinimg.com/736x/1d/da/e3/1ddae34af39331664a6c3488a558fa5b.jpg", 
        heroImage: "https://i.pinimg.com/1200x/df/ba/31/dfba3129af35ddd6d4ab50079c38e898.jpg",
        philosophy: "Food is not just sustenance, it's a story. Every dish I create is a chapter from my heritage, a tribute to the timeless traditions of Indian cooking.",
        bio: "With over 20 years of experience, Chef Vikram Singh is a celebrated master of traditional North Indian flavors. His philosophy is simple: use the freshest ingredients and honor the age-old recipes that have been passed down through generations.",
        signatureDishes: [
            { name: "Tandoori Chicken", img: "https://i.pinimg.com/1200x/99/7e/4d/997e4dbee07b632aedd5dc1279cc316e.jpg" },
            { name: "Fish", img: "https://i.pinimg.com/1200x/5c/89/b7/5c89b70ab3806050c257c791689b97e5.jpg" },
            { name: "Chicken seekh kabab", img: "https://i.pinimg.com/1200x/4c/5b/0f/4c5b0fcc6ca6dcbbb00fd2b26da0eddd.jpg" },
            { name: "Rajma Chawal", img: "https://i.pinimg.com/1200x/f6/7d/13/f67d13f82d372cbf8fe3a4f48f80975e.jpg" },
            { name: "Spicy Samosas", img: "https://i.pinimg.com/1200x/de/c5/3b/dec53b7cc424caadc280795192b2f04f.jpg" },
            { name: "Chole Bhature", img: "https://i.pinimg.com/1200x/6b/2e/42/6b2e42768af595d6f0c0a8cc5e257db3.jpg" }
        ]
    },
    {
        id: 2,
        name: "Dhakar Sharma",
        title: "Mughlai & Kebab Specialist",
        rating: 4.5,
        // New, corrected avatar image
        avatar: "https://i.pinimg.com/1200x/36/4d/f2/364df264fbace7f9e664d018efba5f58.jpg", 
        heroImage: "https://i.pinimg.com/1200x/36/4d/f2/364df264fbace7f9e664d018efba5f58.jpg",
        philosophy: "The art of Mughlai cooking is a delicate dance of spices and patience. I strive to bring that royal elegance and depth of flavor to every single guest.",
        bio: "Chef Priya Sharma brings the royal kitchens of the Mughal Empire to your plate. Her expertise lies in slow-cooking methods and the intricate use of aromatic spices to create rich, flavorful kebabs and curries that are truly unforgettable.",
        signatureDishes: [
            { name: "Butter Chicken", img: "https://i.pinimg.com/736x/42/90/12/429012027518a4975f0c9daf8fd82725.jpg" },
            { name: "Mutton Rogan Josh", img: "https://i.pinimg.com/1200x/9d/77/86/9d778611dbc038fc6a12a467243387d6.jpg" },
            { name: "Chicken Popcorn", img: "https://i.pinimg.com/736x/37/ce/f5/37cef5429dc84630c5dc7ecc73149bb2.jpg" },
        ]
    },
];

// --- Reusable Star Rating Component ---
const StarRating = ({ rating }) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            stars.push(<Star key={i} className="star-icon filled" />);
        } else if (i === Math.ceil(rating) && !Number.isInteger(rating)) {
            stars.push(
                <div key={i} className="star-wrapper">
                    <Star className="star-icon empty" />
                    <Star className="star-icon half-filled" />
                </div>
            );
        } else {
            stars.push(<Star key={i} className="star-icon empty" />);
        }
    }
    return <div className="star-rating">{stars}</div>;
};


// Custom hook for scroll animations
const useScrollAnimation = (ref) => {
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                }
            },
            { threshold: 0.1 }
        );
        if (ref.current) {
            observer.observe(ref.current);
        }
        return () => {
            if (ref.current) {
                observer.unobserve(ref.current);
            }
        };
    }, [ref]);
};

const ChefDashboard = () => {
    const [selectedChef, setSelectedChef] = useState(chefs[0]);
    const mainContentRef = useRef(null);
    const bioRef = useRef(null);
    const dishesRef = useRef(null);

    useScrollAnimation(bioRef);
    useScrollAnimation(dishesRef);

    const handleSelectChef = (chef) => {
        setSelectedChef(chef);
        if (mainContentRef.current) {
            mainContentRef.current.scrollTo(0, 0); // Scroll to top on chef change
        }
    };

    return (
        <div className="chef-dashboard-layout">
            <aside className="chef-main-nav">
                <h2 className="sidebar-title">Our Chefs</h2>
                <div className="chef-nav-list">
                    {chefs.map(chef => (
                        <button 
                            key={chef.id} 
                            className={`chef-nav-item ${selectedChef.id === chef.id ? 'active' : ''}`}
                            onClick={() => handleSelectChef(chef)}
                        >
                            <img src={chef.avatar} alt={chef.name} className="nav-chef-avatar" />
                            <div className="nav-chef-info">
                                <h3 className="nav-chef-name">{chef.name}</h3>
                                <p className="nav-chef-title">{chef.title}</p>
                            </div>
                        </button>
                    ))}
                </div>
            </aside>

            <main ref={mainContentRef} className="chef-scroll-content">
                <header className="chef-hero-section" style={{ '--hero-bg': `url(${selectedChef.heroImage})` }}>
                    <div className="hero-overlay"></div>
                    <div className="hero-content">
                        <h1 className="hero-chef-name">{selectedChef.name}</h1>
                        <p className="hero-chef-title">{selectedChef.title}</p>
                        <StarRating rating={selectedChef.rating} />
                    </div>
                </header>

                <div className="chef-details-wrapper">
                    <section ref={bioRef} className="chef-bio-section animate-on-scroll">
                        <div className="bio-content">
                            <h2 className="section-title">My Philosophy</h2>
                            <blockquote className="chef-quote">"{selectedChef.philosophy}"</blockquote>
                            <p className="chef-bio">{selectedChef.bio}</p>
                        </div>
                    </section>

                    <section ref={dishesRef} className="chef-dishes-section animate-on-scroll">
                        <h2 className="section-title">Signature Creations</h2>
                        <div className="dishes-grid">
                            {selectedChef.signatureDishes.map((dish, index) => (
                                <div key={index} className={`dish-card-item item-${index + 1}`}>
                                    <img src={dish.img} alt={dish.name} className="dish-image" />
                                    <div className="dish-overlay">
                                        <h3 className="dish-name">{dish.name}</h3>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
};

export default ChefDashboard;
