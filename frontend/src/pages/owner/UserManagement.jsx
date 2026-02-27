import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { UserPlus, Edit2, Trash2 } from 'lucide-react';

const UserManagement = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchUsers();
    }, []);

    const [businesses, setBusinesses] = useState([]);

    useEffect(() => {
        fetchUsers();
        fetchBusinesses();
    }, []);

    const fetchUsers = async () => {
        try {
            const response = await api.get('/users');
            setUsers(response.data);
        } catch (error) {
            console.error("Failed to fetch users", error);
        } finally {
            setLoading(false);
        }
    };

    const fetchBusinesses = async () => {
        try {
            const response = await api.get('/businesses');
            setBusinesses(response.data);
        } catch (error) {
            console.error("Failed to fetch businesses", error);
        }
    };

    const handleAssignBusiness = async (userId, businessId) => {
        if (!businessId) return;
        try {
            await api.put(`/users/${userId}/assign-business/${businessId}`);
            fetchUsers();
            alert("Business assigned successfully");
        } catch (error) {
            console.error("Failed to assign business", error);
            alert("Failed to assign business");
        }
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
                <div>
                    <h1 style={{
                        fontSize: '2rem',
                        marginBottom: '0.5rem',
                        background: 'linear-gradient(to right, var(--text-primary), var(--primary))',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}>
                        User Management
                    </h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>Manage users, roles, and assignments</p>
                </div>
                
            </div>

            {loading ? (
                <div style={{ display: 'flex', justifyContent: 'center', padding: '2rem' }}>
                    <div className="animate-spin" style={{ width: '40px', height: '40px', border: '3px solid var(--primary-light)', borderTopColor: 'var(--primary)', borderRadius: '50%' }}></div>
                </div>
            ) : (
                <div className="card" style={{ padding: '0', background: 'transparent', boxShadow: 'none', border: 'none' }}>
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0 0.75rem' }}>
                            <thead>
                                <tr style={{ textAlign: 'left' }}>
                                    <th style={{ padding: '0 1rem', color: 'var(--text-secondary)', fontWeight: 600, fontSize: '0.875rem' }}>NAME</th>
                                    <th style={{ padding: '0 1rem', color: 'var(--text-secondary)', fontWeight: 600, fontSize: '0.875rem' }}>EMAIL</th>
                                    <th style={{ padding: '0 1rem', color: 'var(--text-secondary)', fontWeight: 600, fontSize: '0.875rem' }}>ROLE</th>
                                    <th style={{ padding: '0 1rem', color: 'var(--text-secondary)', fontWeight: 600, fontSize: '0.875rem' }}>ASSIGNED BUSINESS</th>
                                    <th style={{ padding: '0 1rem', color: 'var(--text-secondary)', fontWeight: 600, fontSize: '0.875rem' }}>STATUS</th>
                                    <th style={{ padding: '0 1rem', color: 'var(--text-secondary)', fontWeight: 600, fontSize: '0.875rem' }}>ACTIONS</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map((user) => (
                                    <tr key={user.userId} style={{
                                        background: 'white',
                                        boxShadow: '0 2px 4px rgba(0,0,0,0.02)',
                                        transition: 'transform 0.2s',
                                        borderRadius: '12px'
                                    }}>
                                        <td style={{ padding: '1.25rem 1rem', borderTopLeftRadius: '12px', borderBottomLeftRadius: '12px', fontWeight: 600 }}>{user.name}</td>
                                        <td style={{ padding: '1.25rem 1rem', color: 'var(--text-secondary)' }}>{user.email}</td>
                                        <td style={{ padding: '1.25rem 1rem' }}>
                                            <span style={{
                                                padding: '0.25rem 0.75rem',
                                                borderRadius: '6px',
                                                fontSize: '0.75rem',
                                                fontWeight: 600,
                                                background: '#f1f5f9',
                                                color: '#475569',
                                                border: '1px solid #e2e8f0'
                                            }}>
                                                {user.role}
                                            </span>
                                        </td>
                                        <td style={{ padding: '1.25rem 1rem' }}>
                                            {(user.role === 'MANAGER' || user.role === 'EMPLOYEE') ? (
                                                <select
                                                    value={user.businessId || ''}
                                                    onChange={(e) => handleAssignBusiness(user.userId, e.target.value)}
                                                    className="input-field"
                                                    style={{
                                                        padding: '0.5rem',
                                                        fontSize: '0.875rem',
                                                        width: 'auto',
                                                        minWidth: '150px'
                                                    }}
                                                >
                                                    <option value="">Select Business</option>
                                                    {businesses.map(b => {
                                                        // Check if this business is already assigned to another manager
                                                        const isAssignedToOtherManager = users.some(u =>
                                                            u.role === 'MANAGER' &&
                                                            u.businessId === b.businessId &&
                                                            u.userId !== user.userId
                                                        );

                                                        // Disable option if assigned to someone else, UNLESS it's the current user's business
                                                        // Actually, if it's the current user's business, they can keep it.
                                                        // If it's assigned to someone else, they can't take it.

                                                        // For Employees, no restriction mentioned, but usually one business per employee.
                                                        // Valid logic: A Manager can only have one Business (already enforced by select being single value).
                                                        // Valid logic: A Business can only have one Manager.

                                                        if (user.role === 'MANAGER' && isAssignedToOtherManager) {
                                                            return null; // Or disable: <option disabled ...>
                                                        }

                                                        return (
                                                            <option key={b.businessId} value={b.businessId}>
                                                                {b.businessName}
                                                            </option>
                                                        );
                                                    })}
                                                </select>
                                            ) : (
                                                <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', fontStyle: 'italic' }}>Not Applicable</span>
                                            )}
                                        </td>
                                        <td style={{ padding: '1.25rem 1rem' }}>
                                            <span style={{
                                                padding: '0.35rem 0.85rem',
                                                borderRadius: '9999px',
                                                fontSize: '0.75rem',
                                                fontWeight: 700,
                                                background: user.approved ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                                                color: user.approved ? '#059669' : '#dc2626',
                                                border: `1px solid ${user.approved ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)'}`
                                            }}>
                                                {user.approved ? 'Active' : 'Pending'}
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
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};

export default UserManagement;
