import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const ManageBusinesses = () => {
    const { user } = useAuth();
    const [businesses, setBusinesses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [newBusiness, setNewBusiness] = useState({
        businessName: '',
        businessType: '',
        description: ''
    });

    useEffect(() => {
        fetchBusinesses();
    }, []);

    const fetchBusinesses = async () => {
        try {
            const response = await api.get('/businesses');
            setBusinesses(response.data);
        } catch (error) {
            console.error("Failed to fetch businesses", error);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateBusiness = async (e) => {
        e.preventDefault();
        if (!user || !user.userId) {
            alert("User session invalid. Please login again.");
            return;
        }

        try {
            await api.post('/businesses', {
                ...newBusiness,
                ownerId: user.userId
            });
            setShowModal(false);
            setNewBusiness({ businessName: '', businessType: '', description: '' });
            fetchBusinesses();
        } catch (error) {
            console.error("Failed to create business", error);
            const errorMessage = error.response?.data?.message || "Failed to create business";
            alert(errorMessage);
        }
    };

    return (
        <div className="manage-businesses">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
                <div>
                    <h1 style={{
                        fontSize: '2rem',
                        marginBottom: '0.5rem',
                        background: 'linear-gradient(to right, var(--text-primary), var(--primary))',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}>
                        Manage Businesses
                    </h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>Create and manage your business entities</p>
                </div>
                <button
                    onClick={() => setShowModal(true)}
                    className="btn btn-primary"
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        padding: '0.75rem 1.5rem',
                        boxShadow: '0 4px 6px -1px rgba(99, 102, 241, 0.4)'
                    }}
                >
                    <Plus size={20} />
                    Add Business
                </button>
            </div>

            <div className="card" style={{ padding: '0', background: 'transparent', boxShadow: 'none', border: 'none' }}>
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0 0.75rem' }}>
                        <thead>
                            <tr style={{ textAlign: 'left' }}>
                                <th style={{ padding: '0 1rem', color: 'var(--text-secondary)', fontWeight: 600, fontSize: '0.875rem' }}>NAME</th>
                                <th style={{ padding: '0 1rem', color: 'var(--text-secondary)', fontWeight: 600, fontSize: '0.875rem' }}>MANAGER</th>
                                <th style={{ padding: '0 1rem', color: 'var(--text-secondary)', fontWeight: 600, fontSize: '0.875rem' }}>STATUS</th>
                                <th style={{ padding: '0 1rem', color: 'var(--text-secondary)', fontWeight: 600, fontSize: '0.875rem' }}>ACTIONS</th>
                            </tr>
                        </thead>
                        <tbody>
                            {businesses.map((business, index) => (
                                <tr key={business.businessId || index} style={{
                                    background: 'white',
                                    boxShadow: '0 2px 4px rgba(0,0,0,0.02)',
                                    transition: 'transform 0.2s',
                                    borderRadius: '12px'
                                }}>
                                    <td style={{ padding: '1.25rem 1rem', borderTopLeftRadius: '12px', borderBottomLeftRadius: '12px', fontWeight: 600 }}>
                                        {business.businessName}
                                    </td>
                                    <td style={{ padding: '1.25rem 1rem', color: 'var(--text-secondary)' }}>
                                        {business.ownerName || <span style={{ color: '#94a3b8', fontStyle: 'italic' }}>Unassigned</span>}
                                    </td>
                                    <td style={{ padding: '1.25rem 1rem' }}>
                                        <span style={{
                                            padding: '0.35rem 0.85rem',
                                            borderRadius: '9999px',
                                            fontSize: '0.75rem',
                                            fontWeight: 700,
                                            background: business.status === 'ACTIVE' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                                            color: business.status === 'ACTIVE' ? '#059669' : '#dc2626',
                                            border: `1px solid ${business.status === 'ACTIVE' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)'}`
                                        }}>
                                            {business.status}
                                        </span>
                                    </td>
                                    <td style={{ padding: '1.25rem 1rem', borderTopRightRadius: '12px', borderBottomRightRadius: '12px' }}>
                                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                                            <button className="btn" style={{ padding: '0.5rem', color: 'var(--primary)', background: 'rgba(99, 102, 241, 0.1)' }}>
                                                <Edit2 size={18} />
                                            </button>
                                            <button className="btn" style={{ padding: '0.5rem', color: '#ef4444', background: 'rgba(239, 68, 68, 0.1)' }}>
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {businesses.length === 0 && !loading && (
                                <tr>
                                    <td colSpan="4" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                                            <div style={{ padding: '1rem', borderRadius: '50%', background: '#f1f5f9' }}>
                                                <Plus size={32} color="#94a3b8" />
                                            </div>
                                            <p>No businesses found. Create your first one!</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Create Business Modal */}
            {showModal && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'rgba(15, 23, 42, 0.6)',
                    backdropFilter: 'blur(4px)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 1000,
                    animation: 'fadeIn 0.2s ease-out'
                }}>
                    <div className="card glass-card" style={{
                        width: '100%',
                        maxWidth: '500px',
                        padding: '2rem',
                        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                        border: '1px solid rgba(255, 255, 255, 0.3)'
                    }}>
                        <h2 style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>Add New Business</h2>
                        <form onSubmit={handleCreateBusiness}>
                            <div className="input-group">
                                <label className="input-label">Business Name</label>
                                <input
                                    type="text"
                                    className="input-field"
                                    value={newBusiness.businessName}
                                    onChange={(e) => setNewBusiness({ ...newBusiness, businessName: e.target.value })}
                                    required
                                    placeholder="e.g. Acme Corp"
                                />
                            </div>
                            <div className="input-group">
                                <label className="input-label">Business Type</label>
                                <select
                                    className="input-field"
                                    value={newBusiness.businessType}
                                    onChange={(e) => setNewBusiness({ ...newBusiness, businessType: e.target.value })}
                                    required
                                >
                                    <option value="">Select Type</option>
                                    <option value="RETAIL">Retail</option>
                                    <option value="SERVICE">Service</option>
                                    <option value="MANUFACTURING">Manufacturing</option>
                                    <option value="OTHER">Other</option>
                                </select>
                            </div>
                            <div className="input-group">
                                <label className="input-label">Description</label>
                                <textarea
                                    className="input-field"
                                    value={newBusiness.description}
                                    onChange={(e) => setNewBusiness({ ...newBusiness, description: e.target.value })}
                                    rows="3"
                                    placeholder="Brief description of the business..."
                                />
                            </div>
                            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                                <button
                                    type="button"
                                    className="btn"
                                    onClick={() => setShowModal(false)}
                                    style={{ flex: 1, background: '#f1f5f9', color: '#64748b' }}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="btn btn-primary"
                                    style={{ flex: 1 }}
                                >
                                    Create Business
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ManageBusinesses;
