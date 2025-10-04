import React from 'react'; // Removed useState and useEffect
import './UserDashboard.css';
import { FaUser, FaPhoneAlt, FaWallet, FaBoxOpen } from 'react-icons/fa';

export default function UserDashboard() {

  const userData = {
    name: 'Aarav Sharma',
    phone: '+91 98765 43210',
    totalSpent: 4750,
    totalOrders: 8
  };

  const currentOrders = [
    { id: '#ORD101', item: 'Paneer Butter Masala', status: 'Preparing' },
    { id: '#ORD103', item: 'Hyderabadi Biryani', status: 'Out for Delivery' }
  ];

  const orderHistory = [
    { id: '#ORD095', item: 'Chicken Tikka Pizza', date: '15-Aug-2025', status: 'Delivered' },
    { id: '#ORD092', item: 'Masala Dosa', date: '11-Aug-2025', status: 'Delivered' },
    { id: '#ORD088', item: 'Chilli Paneer', date: '05-Aug-2025', status: 'Cancelled' }
  ];
  // --- End of Dummy Data ---

  return (
    <div className="dashboard-container">
      <div className="summary-container">
        <div className="user-info">
          <FaUser className="user-icon" />
          <div>
            <h1>{userData.name}</h1>
            <p><FaPhoneAlt size={12} /> {userData.phone}</p>
          </div>
        </div>
        <div className="user-stats">
          <div className="stat-box">
            <FaWallet className="stat-icon" />
            <div>
              <span>Total Spent</span>
              <h2>₹{userData.totalSpent.toLocaleString('en-IN')}</h2>
            </div>
          </div>
          <div className="stat-box">
            <FaBoxOpen className="stat-icon" />
            <div>
              <span>Total Orders</span>
              <h2>{userData.totalOrders}</h2>
            </div>
          </div>
        </div>
      </div>

      <div className="table-container">
        <h2>Current Order Status</h2>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Order</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {currentOrders.length > 0 ? (
                currentOrders.map(order => (
                  <tr key={order.id}>
                    <td>{order.id}</td>
                    <td>{order.item}</td>
                    <td>
                      <span className={`status status-${order.status.toLowerCase().replace(/ /g, '-')}`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3">No active orders right now.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="table-container">
        <h2>Order History</h2>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Order</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {orderHistory.length > 0 ? (
                orderHistory.map(order => (
                  <tr key={order.id}>
                    <td>{order.id}</td>
                    <td>{order.item}</td>
                    <td>{order.date}</td>
                    <td>
                      <span className={`status status-${order.status.toLowerCase()}`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4">You have no past orders.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}