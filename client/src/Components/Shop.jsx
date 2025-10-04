import React, { useState, useMemo, useEffect } from 'react';
import './Shop.css';
import { Search, Trash2, Star, IndianRupee, MapPin, CreditCard, ArrowLeft } from 'lucide-react';

const products = [
  { id: 1, name: "Paneer Tikka Masala", maker: "by Chef Vikram Singh", rating: 4.8, reviews: 102, price: 350, category: "Veg", img: "https://i.imgur.com/3fl2pgr.jpg" },
  { id: 2, name: "Butter Chicken", maker: "by Chef Priya Sharma", rating: 4.9, reviews: 250, price: 450, category: "Non-Veg", img: "https://i.pinimg.com/736x/22/26/0a/22260acab33ad32c1073fb10f751a4e3.jpg" },
  { id: 3, name: "Spicy Samosas (4 pcs)", maker: "by Tandoori House", rating: 4.5, reviews: 88, price: 120, category: "Appetizers", img: "https://i.imgur.com/aO7Q42G.jpg" },
  { id: 4, name: "Dal Makhani", maker: "by Chef Vikram Singh", rating: 4.7, reviews: 150, price: 300, category: "Veg", img: "https://i.imgur.com/N52k5eB.jpg" },
  { id: 5, name: "Mutton Rogan Josh", maker: "by Chef Priya Sharma", rating: 4.8, reviews: 180, price: 550, category: "Non-Veg", img: "https://i.pinimg.com/1200x/7e/d8/02/7ed8023847cf71ee206b2d04c136576b.jpg" },
  { id: 6, name: "Gulab Jamun", maker: "by Sweet Delights", rating: 4.9, reviews: 310, price: 150, category: "Desserts", img: "https://i.imgur.com/y8B65V6.jpg" },
  { id: 7, name: "Veg Biryani", maker: "by Chef Vikram Singh", rating: 4.6, reviews: 115, price: 280, category: "Veg", img: "https://i.imgur.com/kP8vH4i.jpg" },
  { id: 8, name: "Tandoori Chicken", maker: "by Tandoori House", rating: 4.7, reviews: 195, price: 480, category: "Appetizers", img: "https://i.imgur.com/c4pB4jH.jpg" },
];

const ProductCard = ({ product, addToCart }) => {
  return (
    <div className="product-card">
      <img src={product.img} alt={product.name} className="product-image" />
      <div className="card-detail">
        <p className="category">{product.category}</p>
        <h4 className="name">{product.name}</h4>
        <p className="maker">{product.maker}</p>
        <span className="rating">
          <Star color="#fbbf24" fill="#fbbf24" size={16} /> {product.rating} ({product.reviews} reviews)
        </span>
        <div className='price-order'>
          <div className="price">
            <IndianRupee size={18} /> {product.price.toFixed(2)}
          </div>
          <div className="Order-btn">
            <button onClick={() => addToCart(product)}>Order</button>
          </div>
        </div>
      </div>
    </div>
  );
};

const DishGrid = ({ products, addToCart }) => {
  return (
    <div className="dish-grid">
      {products.length > 0 ? (
        products.map((product) => (
            <ProductCard key={product.id} product={product} addToCart={addToCart} />
        ))
       ) : (
        <p className="no-products-found">No dishes found for this category.</p>
       )}
    </div>
  );
};

const OrderSummary = ({ cartItems, removeFromCart, calculateTotal, orderStep, setOrderStep, addressInfo, setAddressInfo }) => {
    const [paymentMethod, setPaymentMethod] = useState('card');

    const handleAddressChange = (e) => {
        const { name, value } = e.target;
        setAddressInfo(prev => ({ ...prev, [name]: value }));
    };

    const isAddressComplete = useMemo(() => {
        return Object.values(addressInfo).every(field => field.trim() !== '');
    }, [addressInfo]);

    const renderContent = () => {
        switch (orderStep) {
            case 'address':
                return (
                    <div className="checkout-step">
                        <h3 className="step-title"><MapPin size={20} /> Delivery Address</h3>
                        <form className="address-form">
                            <div className="form-field">
                                <label htmlFor="fullName">Full Name</label>
                                <input id="fullName" name="fullName" value={addressInfo.fullName} onChange={handleAddressChange} type="text" placeholder="John Doe" />
                            </div>
                            <div className="form-field">
                                <label htmlFor="addressLine1">Address Line 1</label>
                                <input id="addressLine1" name="addressLine1" value={addressInfo.addressLine1} onChange={handleAddressChange} type="text" placeholder="House No, Street Name" />
                            </div>
                            <div className="form-field">
                                <label htmlFor="city">City</label>
                                <input id="city" name="city" value={addressInfo.city} onChange={handleAddressChange} type="text" placeholder="e.g. Mumbai" />
                            </div>
                            <div className="form-field">
                                <label htmlFor="pincode">Pincode</label>
                                <input id="pincode" name="pincode" value={addressInfo.pincode} onChange={handleAddressChange} type="text" placeholder="e.g. 400001" />
                            </div>
                             <div className="form-field">
                                <label htmlFor="phone">Phone Number</label>
                                <input id="phone" name="phone" value={addressInfo.phone} onChange={handleAddressChange} type="text" placeholder="+91 98765 43210" />
                            </div>
                        </form>
                    </div>
                );
            case 'payment':
                return (
                    <div className="checkout-step">
                        <h3 className="step-title"><CreditCard size={20} /> Payment Options</h3>
                        <div className="payment-options">
                            <button onClick={() => setPaymentMethod('card')} className={`payment-option-btn ${paymentMethod === 'card' ? 'active' : ''}`}>Credit/Debit Card</button>
                            <button onClick={() => setPaymentMethod('upi')} className={`payment-option-btn ${paymentMethod === 'upi' ? 'active' : ''}`}>UPI</button>
                            <button onClick={() => setPaymentMethod('cod')} className={`payment-option-btn ${paymentMethod === 'cod' ? 'active' : ''}`}>Cash on Delivery</button>
                        </div>
                        {paymentMethod === 'card' && (
                            <form className="payment-details-form">
                                <div className="form-field">
                                    <label>Card Number</label>
                                    <input type="text" placeholder="1234 5678 9101 1121" />
                                </div>
                                <div className="form-field">
                                    <label>Cardholder Name</label>
                                    <input type="text" placeholder="John Doe" />
                                </div>
                                <div className="form-row">
                                    <div className="form-field">
                                        <label>Expiry Date</label>
                                        <input type="text" placeholder="MM/YY" />
                                    </div>
                                    <div className="form-field">
                                        <label>CVV</label>
                                        <input type="text" placeholder="123" />
                                    </div>
                                </div>
                            </form>
                        )}
                        {paymentMethod === 'upi' && (
                             <div className="payment-details-info">
                                <p>Scan the QR code with your UPI app</p>
                                <img src="https://placehold.co/150x150/ffffff/333333?text=QR+Code" alt="QR Code" className="qr-code" />
                                <div className="form-field">
                                    <label>Or enter your UPI ID</label>
                                    <input type="text" placeholder="yourname@bank" />
                                </div>
                            </div>
                        )}
                        {paymentMethod === 'cod' && (
                            <div className="payment-details-info">
                                <p>Please keep the exact amount ready upon delivery. Our delivery partner may not be able to provide change.</p>
                            </div>
                        )}
                    </div>
                );
            case 'items':
            default:
                return (
                    <div className="order-items-list">
                        {cartItems.map(item => (
                            <div key={item.id} className="order-item">
                                <div className="item-info">
                                    <img src={item.img} alt={item.name} className="item-img" />
                                    <div className="item-details">
                                        <p className="item-name">{item.name}</p>
                                        <p className="item-price"><IndianRupee size={12} /> {item.price.toFixed(2)}</p>
                                    </div>
                                </div>
                                <div className="item-qty">{item.quantity}</div>
                                <div className="item-total-price"><IndianRupee size={14} /> {(item.price * item.quantity).toFixed(2)}</div>
                                <button onClick={() => removeFromCart(item.id)} className="item-delete-btn"><Trash2 size={16} /></button>
                            </div>
                        ))}
                    </div>
                );
        }
    };

    const renderFooter = () => {
        switch (orderStep) {
            case 'address':
                return <button className="payment-btn" disabled={!isAddressComplete} onClick={() => setOrderStep('payment')}>Continue to Payment</button>;
            case 'payment':
                return <button className="payment-btn" onClick={() => alert('Order Placed!')}>Place Order</button>;
            case 'items':
            default:
                return <button className="payment-btn" onClick={() => setOrderStep('address')}>Enter Address</button>;
        }
    };

    return (
        <aside className="order-summary">
            <h2 className="order-title">
                {orderStep !== 'items' && 
                    <button className="back-btn" onClick={() => setOrderStep(orderStep === 'payment' ? 'address' : 'items')}>
                        <ArrowLeft size={20} />
                    </button>
                }
                Orders #34562
            </h2>
            <div className="order-type-tabs">
                <button className={`order-type-btn ${orderStep === 'items' ? 'active' : ''}`}>Items</button>
                <button className={`order-type-btn ${orderStep === 'address' ? 'active' : ''}`}>Address</button>
                <button className={`order-type-btn ${orderStep === 'payment' ? 'active' : ''}`}>Payment</button>
            </div>
            {orderStep === 'items' && (
              <div className="order-table-header">
                  <span>Item</span>
                  <span>Qty</span>
                  <span>Price</span>
              </div>
            )}
            
            {renderContent()}
            
            <div className="order-footer">
                <div className="order-total">
                    <span>Sub total</span>
                    <span><IndianRupee size={16} /> {calculateTotal().toFixed(2)}</span>
                </div>
                {renderFooter()}
            </div>
        </aside>
    );
}

const Shop = () => {
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [cartItems, setCartItems] = useState([]);
  const [orderStep, setOrderStep] = useState('items');
  const [addressInfo, setAddressInfo] = useState({ fullName: '', addressLine1: '', city: '', pincode: '', phone: '' });

  useEffect(() => {
    if (cartItems.length === 0) {
        setOrderStep('items');
    }
  }, [cartItems]);

  const categories = ['All', 'Veg', 'Non-Veg', 'Appetizers', 'Desserts'];
  const currentDate = new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  const addToCart = (product) => {
    setCartItems(prevItems => {
        const itemExists = prevItems.find(item => item.id === product.id);
        if (itemExists) {
            return prevItems.map(item =>
                item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
            );
        }
        return [...prevItems, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
  };
  
  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const filteredProducts = useMemo(() => {
    if (categoryFilter === 'All') return products;
    return products.filter(product => product.category === categoryFilter);
  }, [categoryFilter]);

  return (
    <div className="shop-container">
      <main className={`main-content ${cartItems.length > 0 ? 'shifted' : ''}`}>
        <header className="top-info">
          <div className="left-info">
            <h1 className='username'>Jaeger Resto</h1>
            <p className='current-date'>{currentDate}</p>
          </div>
          <div className="search-wrapper">
            <Search className="search-icon" size={20} />
            <input
              type="search"
              className="search-bar"
              placeholder='Search for food, coffee, etc..'
            />
          </div>
        </header>

        <nav className='category-line'>
          {categories.map(cat => (
             <button 
                key={cat}
                className={`category-button ${categoryFilter === cat ? "active" : ""}`} 
                onClick={() => setCategoryFilter(cat)}
             >
                {cat}
             </button>
          ))}
        </nav>

        <section className="dishes-section">
          <div className="dishes-header">
            <h2>Choose Dishes</h2>
          </div>
          <DishGrid products={filteredProducts} addToCart={addToCart} />
        </section>
      </main>

      {cartItems.length > 0 && (
        <OrderSummary
          cartItems={cartItems}
          removeFromCart={removeFromCart}
          calculateTotal={calculateTotal}
          orderStep={orderStep}
          setOrderStep={setOrderStep}
          addressInfo={addressInfo}
          setAddressInfo={setAddressInfo}
        />
      )}
    </div>
  );
};

export default Shop;
