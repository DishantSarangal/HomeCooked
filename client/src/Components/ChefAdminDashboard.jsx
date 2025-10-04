import React, { useState, useMemo, useEffect } from 'react';
import './ChefAdminDashboard.css';
import { Edit, Trash2, X, Star, PlusCircle, CheckCircle, Clock, Book, MessageSquare } from 'lucide-react';

// --- Mock Data ---
const initialDishes = [
    { id: 1, name: 'Butter Chicken', price: 450.00, image: 'https://i.imgur.com/rX1h9RS.jpg' },
    { id: 2, name: 'Paneer Tikka Masala', price: 350.00, image: 'https://i.imgur.com/3fl2pgr.jpg' },
    { id: 3, name: 'Mutton Rogan Josh', price: 550.00, image: 'https://i.imgur.com/rI7YJmm.jpg' },
    { id: 4, name: 'Spicy Samosas', price: 120.00, image: 'https://i.imgur.com/aO7Q42G.jpg' },
];

const initialOrders = [
    { id: '#876365', customer: 'Jane Smith', items: 3, status: 'Pending' },
    { id: '#876367', customer: 'Sara Garcia', items: 2, status: 'Pending' },
    { id: '#876364', customer: 'John Doe', items: 1, status: 'Delivered' },
    { id: '#876366', customer: 'Sam Wilson', items: 4, status: 'Delivered' },
];

const initialChefProfile = {
    name: "Priya Sharma",
    title: "Mughlai & Kebab Specialist",
    avatar: "https://i.imgur.com/x9zJjVj.jpg",
    bio: "Chef Priya Sharma brings the royal kitchens of the Mughal Empire to your plate. Her expertise lies in slow-cooking methods and the intricate use of aromatic spices."
};

const reviews = [
    { id: 1, customer: 'Jane Smith', rating: 5, comment: "The Butter Chicken was absolutely divine! Best I've ever had." },
    { id: 2, customer: 'Sam Wilson', rating: 4, comment: "Great food, but the delivery was a bit slow. The Paneer Tikka was worth the wait though." },
];

// --- Components ---
const StatCard = ({ title, value }) => (
    <div className="stat-card-revamped">
        <p className="stat-title-revamped">{title}</p>
        <p className="stat-value-revamped">{value}</p>
    </div>
);

const ChefAdminDashboard = () => {
    const [dishes, setDishes] = useState(initialDishes);
    const [orders, setOrders] = useState(initialOrders);
    const [chefProfile, setChefProfile] = useState(initialChefProfile);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalType, setModalType] = useState(''); // 'addDish', 'editProfile', 'editDish'
    const [editingDish, setEditingDish] = useState(null);

    const pendingOrders = useMemo(() => orders.filter(o => o.status === 'Pending'), [orders]);
    const deliveredOrders = useMemo(() => orders.filter(o => o.status === 'Delivered'), [orders]);

    const handleMarkAsDelivered = (orderId) => {
        setOrders(orders.map(order => order.id === orderId ? { ...order, status: 'Delivered' } : order));
    };
    
    const handleProfileChange = (e) => {
        const { name, value } = e.target;
        setChefProfile(prev => ({ ...prev, [name]: value }));
    };

    const openModal = (type, data = null) => {
        setModalType(type);
        if (type === 'editDish') {
            setEditingDish(data);
        }
        setIsModalOpen(true);
    };
    
    const closeModal = () => {
        setIsModalOpen(false);
        setModalType('');
        setEditingDish(null);
    };

    const handleDishSubmit = (e) => {
        e.preventDefault();
        // In a real app, you'd handle form submission to a backend here
        closeModal();
    };

    return (
        <div className="chef-admin-dashboard-revamped">
            <aside className="left-column">
                <div className="chef-profile-widget">
                    <img src={chefProfile.avatar} alt={chefProfile.name} className="chef-avatar-large" />
                    <h2 className="chef-name-large">{chefProfile.name}</h2>
                    <p className="chef-title-large">{chefProfile.title}</p>
                    <button className="edit-profile-btn" onClick={() => openModal('editProfile')}>Edit Profile</button>
                </div>
                <div className="stats-widget">
                    <StatCard title="Today's Revenue" value="₹12,850" />
                    <StatCard title="Orders Today" value={orders.length} />
                    <StatCard title="Total Dishes on Menu" value={dishes.length} />
                    <StatCard title="Customer Reviews" value={reviews.length} />
                </div>
            </aside>

            <main className="center-column">
                <div className="dishes-widget">
                    <div className="widget-header">
                        <h3 className="widget-title">My Dishes</h3>
                        <button className="add-dish-btn" onClick={() => openModal('addDish')}>
                            <PlusCircle size={18} />
                            <span>Add New Dish</span>
                        </button>
                    </div>
                    <div className="dish-list-admin">
                        {dishes.map(dish => (
                            <div className="dish-item-admin" key={dish.id}>
                                <img src={dish.image} alt={dish.name} className="dish-image-admin" />
                                <div className="dish-info-admin">
                                    <p className="dish-name-admin">{dish.name}</p>
                                    <p className="dish-price-admin">₹{dish.price.toFixed(2)}</p>
                                </div>
                                <div className="dish-actions-admin">
                                    <button className="dish-action-btn" onClick={() => openModal('editDish', dish)}><Edit size={16} /></button>
                                    <button className="dish-action-btn delete"><Trash2 size={16} /></button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </main>

            <aside className="right-column">
                <div className="order-queue-widget">
                    <h3 className="widget-title">Order Queue</h3>
                    <div className="order-list">
                        <h4 className="order-list-title">Pending Orders</h4>
                        {pendingOrders.map(order => (
                            <div className="order-list-item" key={order.id}>
                                <div className="order-item-info">
                                    <p className="order-item-id">{order.id}</p>
                                    <p className="order-item-customer">{order.customer} ({order.items} items)</p>
                                </div>
                                <button className="mark-delivered-btn" onClick={() => handleMarkAsDelivered(order.id)}>
                                    <CheckCircle size={16} />
                                </button>
                            </div>
                        ))}
                    </div>
                    <div className="order-list delivered">
                        <h4 className="order-list-title">Delivered Orders</h4>
                        {deliveredOrders.map(order => (
                             <div className="order-list-item" key={order.id}>
                                <div className="order-item-info">
                                    <p className="order-item-id">{order.id}</p>
                                    <p className="order-item-customer">{order.customer} ({order.items} items)</p>
                                </div>
                                <CheckCircle size={16} className="delivered-icon" />
                            </div>
                        ))}
                    </div>
                </div>
            </aside>

            {isModalOpen && (
                <div className="modal-backdrop">
                    <div className="modal-content">
                        <button className="modal-close-btn" onClick={closeModal}><X size={24} /></button>
                        {modalType === 'addDish' && (
                            <>
                                <h2 className="modal-title">Add New Dish</h2>
                                <form className="modal-form" onSubmit={handleDishSubmit}>
                                    <input type="text" placeholder="Dish Name" required />
                                    <input type="text" placeholder="Price (e.g., 450.00)" required />
                                    <input type="text" placeholder="Image URL" required />
                                    <button type="submit" className="modal-submit-btn">Save Dish</button>
                                </form>
                            </>
                        )}
                        {modalType === 'editDish' && (
                            <>
                                <h2 className="modal-title">Edit Dish</h2>
                                <form className="modal-form" onSubmit={handleDishSubmit}>
                                    <input type="text" defaultValue={editingDish.name} required />
                                    <input type="text" defaultValue={editingDish.price.toFixed(2)} required />
                                    <input type="text" defaultValue={editingDish.image} required />
                                    <button type="submit" className="modal-submit-btn">Update Dish</button>
                                </form>
                            </>
                        )}
                        {modalType === 'editProfile' && (
                             <>
                                <h2 className="modal-title">Edit Profile</h2>
                                <form className="modal-form" onSubmit={closeModal}>
                                    <input name="name" value={chefProfile.name} onChange={handleProfileChange} type="text" />
                                    <input name="title" value={chefProfile.title} onChange={handleProfileChange} type="text" />
                                    <textarea name="bio" value={chefProfile.bio} onChange={handleProfileChange} rows="4"></textarea>
                                    <button type="submit" className="modal-submit-btn">Save Changes</button>
                                </form>
                            </>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default ChefAdminDashboard;
