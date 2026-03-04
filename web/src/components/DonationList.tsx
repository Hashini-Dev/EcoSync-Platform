import React from 'react';

interface Donation {
    id: number;
    itemName: string;
    quantity: number;
    status: string;
    expiryTime: string;
}

interface DonationListProps {
    donations: Donation[];
    loading: boolean;
}

const DonationList: React.FC<DonationListProps> = ({ donations, loading }) => {
    if (loading) return <div className="glass-panel">Loading donations...</div>;

    return (
        <div className="donation-list-container glass-panel">
            <h3>Active Donations</h3>
            <table className="donation-table">
                <thead>
                    <tr>
                        <th>Item</th>
                        <th>Quantity</th>
                        <th>Status</th>
                        <th>Expiry</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {donations.map(d => {
                        const dateStr = d.expiryTime.endsWith('Z') ? d.expiryTime : d.expiryTime + 'Z';
                        console.log(`Donation ${d.id}: raw=${d.expiryTime}, dateStr=${dateStr}, local=${new Date(dateStr).toLocaleString()}`);
                        return (
                            <tr key={d.id}>
                                <td>{d.itemName}</td>
                                <td>{d.quantity}</td>
                                <td><span className={`status-badge ${d.status.toLowerCase()}`}>{d.status}</span></td>
                                <td>{new Date(dateStr).toLocaleString()}</td>
                                <td><button className="btn-primary small">Manage</button></td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
};

export default DonationList;
