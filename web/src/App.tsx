import { useState, useEffect } from 'react';
import './App.css';
import DonationList from './components/DonationList';

interface Donation {
  id: number;
  itemName: string;
  quantity: number;
  status: string;
  expiryTime: string;
}

function App() {
  const [donations, setDonations] = useState<Donation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:8080/api/donations')
      .then(res => res.json())
      .then(data => {
        console.log("Dashboard - Raw donation data fetched:", JSON.stringify(data, null, 2));
        setDonations(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Dashboard - Failed to fetch donations:", err);
        setLoading(false);
      });
  }, []);

  const availableResources = donations.filter(d => d.status === 'AVAILABLE').length;
  const activeClaims = donations.filter(d => d.status === 'CLAIMED').length;

  // Calculate near expiry (less than 24 hours)
  // Calculate near expiry (less than 24 hours, ONLY for available items)
  const nearExpiry = donations.filter(d => {
    if (d.status !== 'AVAILABLE') return false;
    const dateStr = d.expiryTime.endsWith('Z') ? d.expiryTime : d.expiryTime + 'Z';
    const expiryDate = new Date(dateStr);
    const now = new Date();
    const diffHours = (expiryDate.getTime() - now.getTime()) / (1000 * 60 * 60);
    return diffHours > 0 && diffHours < 24;
  }).length;

  return (
    <div className="dashboard-container">
      <nav className="sidebar glass-panel">
        <div className="brand">
          <h1>EcoSync</h1>
        </div>
        <ul className="nav-links">
          <li className="active">Overview</li>
          <li>Donations</li>
          <li>Logistics</li>
          <li>NGOs</li>
        </ul>
      </nav>

      <main className="main-content">
        <header className="top-bar">
          <h2>Humanitarian Resource Overview</h2>
          <div className="user-profile">
            <span>Admin</span>
          </div>
        </header>

        <section className="stats-grid">
          <div className="stat-card glass-panel">
            <h3>Active Claims</h3>
            <p className="stat-value">{activeClaims}</p>
          </div>
          <div className="stat-card glass-panel">
            <h3>Available Resources</h3>
            <p className="stat-value">{availableResources}</p>
          </div>
          <div className="stat-card glass-panel urgent">
            <h3>Near Expiry</h3>
            <p className="stat-value">{nearExpiry}</p>
          </div>
        </section>

        <DonationList donations={donations} loading={loading} />

        <section className="map-placeholder glass-panel" style={{ marginTop: '2rem' }}>
          <div className="placeholder-text">Real-time Logistics Map Integration</div>
        </section>
      </main>
    </div>
  );
}

export default App;

