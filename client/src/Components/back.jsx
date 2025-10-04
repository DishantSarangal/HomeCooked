import React, { useState, useEffect } from 'react';
import './UserDashboard.css';
import { FaUser, FaPhoneAlt, FaWallet, FaBoxOpen } from 'react-icons/fa';

export default function UserDashboard() {
  const [userData, setUserData] = useState(null);
  const [currentOrders, setCurrentOrders] = useState([]);
  const [orderHistory, setOrderHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // IMPORTANT: Make sure these URLs match your backend endpoints
        const userResponse = await fetch('http://localhost:5000/api/user-details');
        const currentOrdersResponse = await fetch('http://localhost:5000/api/current-orders');
        const historyResponse = await fetch('http://localhost:5000/api/order-history');

        if (!userResponse.ok || !currentOrdersResponse.ok || !historyResponse.ok) {
          throw new Error('Failed to fetch data from the server.');
        }

        const userDataJson = await userResponse.json();
        const currentOrdersJson = await currentOrdersResponse.json();
        const historyJson = await historyResponse.json();

        setUserData(userDataJson);
        setCurrentOrders(currentOrdersJson);
        setOrderHistory(historyJson);

      } catch (err) {
        setError(err.message);
        console.error("Error fetching dashboard data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return <div className="dashboard-message">Loading Dashboard...</div>;
  }

  if (error) {
    return <div className="dashboard-message error">{error}</div>;
  }
  
  if (!userData) {
      return <div className="dashboard-message">Could not find user data.</div>
  }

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