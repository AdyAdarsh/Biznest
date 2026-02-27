import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import {
    Users,
    Briefcase,
    DollarSign,
    TrendingUp,
    MoreVertical
} from 'lucide-react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';

// Move StatCard outside component to prevent recreation on each render
const StatCard = ({ title, value, icon: Icon, color, gradient, subValue }) => (
    <div className="stat-card" style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        background: 'white',
        border: '1px solid rgba(255,255,255,0.6)',
        padding: '1.5rem',
        borderRadius: '12px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
    }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>{title}</p>
                <h3 style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--text-primary)' }}>{value}</h3>
            </div>
            <div style={{
                padding: '0.875rem',
                borderRadius: '16px',
                background: gradient || `${color}15`,
                color: gradient ? 'white' : color,
                boxShadow: gradient ? '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)' : 'none'
            }}>
                <Icon size={24} />
            </div>
        </div>
        {subValue && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: '#10b981', fontWeight: 500 }}>
                <TrendingUp size={16} />
                <span>{subValue}</span>
            </div>
        )}
    </div>
);

const OwnerDashboard = () => {
    const { user } = useAuth();
    const [stats, setStats] = useState({
        totalBusinesses: 0,
        totalManagers: 0,
        totalEmployees: 0,
        totalRevenue: 120500 // Mock for now as per design image
    });
    const [revenueData, setRevenueData] = useState([]);
    const [businesses, setBusinesses] = useState([]);
    const [loading, setLoading] = useState(true);

    const loadData = async () => {
        try {
            const [businessesRes, usersRes, revenueRes] = await Promise.all([
                api.get('/businesses'),
                api.get('/users'),
                api.get('/finance/chart/monthly/all')
            ]);

            // Safety checks
            const businessesData = Array.isArray(businessesRes?.data) ? businessesRes.data : [];
            const usersData = Array.isArray(usersRes?.data) ? usersRes.data : [];
            const revenueChartData = Array.isArray(revenueRes?.data) ? revenueRes.data : [];

            console.log("Dashboard Data Loaded:", { businesses: businessesData.length, users: usersData.length, revenue: revenueChartData.length });

            setBusinesses(businessesData);
            setRevenueData(revenueChartData);

            const managers = usersData.filter(u => u.role === 'MANAGER');
            const employees = usersData.filter(u => u.role === 'EMPLOYEE');

            // Calculate total revenue from the chart data (sum of income)
            const totalRevenue = revenueChartData.reduce((acc, curr) => acc + (curr.income || 0), 0);

            setStats(prev => ({
                ...prev,
                totalBusinesses: businessesData.length,
                totalManagers: managers.length,
                totalEmployees: employees.length,
                totalRevenue: totalRevenue || prev.totalRevenue // Fallback to mock if no data
            }));
        } catch (error) {
            console.error("Failed to fetch dashboard data", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    // Loading state
    if (loading) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
                <div style={{ textAlign: 'center' }}>
                    <div style={{ width: '40px', height: '40px', border: '4px solid #f3f3f3', borderTop: '4px solid #6366f1', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto 1rem' }}></div>
                    <p style={{ color: 'var(--text-secondary)' }}>Loading dashboard...</p>
                </div>
            </div>
        );
    }

    return (
        <div style={{ padding: '1.5rem' }}>
            {/* Add spinner animation */}
            <style>{`
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
                .stat-card {
                    transition: transform 0.2s ease, box-shadow 0.2s ease;
                }
                .stat-card:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
                }
            `}</style>

            <div style={{ marginBottom: '2.5rem' }}>
                <h1 style={{
                    fontSize: '2rem',
                    marginBottom: '0.5rem',
                    background: 'linear-gradient(to right, #1e293b, #6366f1)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                }}>
                    Welcome back, {user?.name || 'Admin'}
                </h1>
                <p style={{ color: '#64748b', fontSize: '1.1rem' }}>
                    Here's what's happening across your organization today.
                </p>
            </div>

            {/* Stats Grid */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(1, 1fr)',
                gap: '1.5rem',
                marginBottom: '2.5rem'
            }}>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '1.5rem'
                }}>
                    <StatCard
                        title="Total Businesses"
                        value={stats.totalBusinesses}
                        icon={Briefcase}
                        color="#6366f1"
                        gradient="linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)"
                    />
                    <StatCard
                        title="Total Managers"
                        value={stats.totalManagers}
                        icon={Users}
                        color="#f59e0b"
                        gradient="linear-gradient(135deg, #f59e0b 0%, #d97706 100%)"
                    />
                    <StatCard
                        title="Total Employees"
                        value={stats.totalEmployees}
                        icon={Users}
                        color="#10b981"
                        gradient="linear-gradient(135deg, #10b981 0%, #059669 100%)"
                    />
                    <StatCard
                        title="Total Revenue"
                        value={`₹${stats.totalRevenue.toLocaleString()}`}
                        icon={DollarSign}
                        color="#ef4444"
                        gradient="linear-gradient(135deg, #ef4444 0%, #dc2626 100%)"
                        subValue="+12% from last month"
                    />
                </div>
            </div>

            {/* Main Content Grid */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr',
                gap: '1.5rem'
            }}>
                {/* Business Overview Table */}
                <div className="business-table-card" style={{
                    background: 'white',
                    borderRadius: '12px',
                    padding: '1.5rem',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
                }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#1e293b' }}>Business Overview</h3>
                        <button style={{
                            padding: '0.5rem',
                            background: 'transparent',
                            border: 'none',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            color: '#64748b',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            <MoreVertical size={20} />
                        </button>
                    </div>

                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0 0.5rem', fontSize: '0.9rem' }}>
                            <thead>
                                <tr style={{ textAlign: 'left', color: '#64748b' }}>
                                    <th style={{ padding: '0.75rem 1rem', fontWeight: 600 }}>Business Name</th>
                                    <th style={{ padding: '0.75rem 1rem', fontWeight: 600 }}>Manager</th>
                                    <th style={{ padding: '0.75rem 1rem', fontWeight: 600 }}>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {businesses.length > 0 ? (
                                    businesses.map((business, index) => (
                                        <tr key={business.businessId || business.id || index}>
                                            <td style={{
                                                padding: '1rem 1rem',
                                                fontWeight: 600,
                                                background: '#f8fafc',
                                                borderTopLeftRadius: '12px',
                                                borderBottomLeftRadius: '12px',
                                                color: '#1e293b'
                                            }}>
                                                {business.businessName || business.name || 'N/A'}
                                            </td>
                                            <td style={{
                                                padding: '1rem 1rem',
                                                color: '#64748b',
                                                background: '#f8fafc'
                                            }}>
                                                {business.managerName || business.ownerName || 'Unassigned'}
                                            </td>
                                            <td style={{
                                                padding: '1rem 1rem',
                                                background: '#f8fafc',
                                                borderTopRightRadius: '12px',
                                                borderBottomRightRadius: '12px'
                                            }}>
                                                <span style={{
                                                    padding: '0.35rem 0.85rem',
                                                    borderRadius: '9999px',
                                                    fontSize: '0.75rem',
                                                    fontWeight: 700,
                                                    background: business.status === 'ACTIVE' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                                                    color: business.status === 'ACTIVE' ? '#059669' : '#dc2626',
                                                    border: `1px solid ${business.status === 'ACTIVE' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)'}`
                                                }}>
                                                    {business.status || 'INACTIVE'}
                                                </span>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="3" style={{ padding: '2rem 0', textAlign: 'center', color: '#64748b' }}>
                                            No businesses found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Revenue Chart */}
                <div className="revenue-chart-card" style={{
                    background: 'white',
                    borderRadius: '12px',
                    padding: '1.5rem',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
                }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#1e293b' }}>Revenue Trends</h3>
                        <select style={{
                            padding: '0.5rem 1rem',
                            borderRadius: '8px',
                            border: '1px solid #e2e8f0',
                            fontSize: '0.875rem',
                            color: '#64748b',
                            background: 'white',
                            cursor: 'pointer'
                        }}>
                            <option>This Year</option>
                            <option>Last Year</option>
                        </select>
                    </div>
                    <div style={{ height: '300px', width: '100%' }}>
                        {revenueData.length > 0 ? (
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={revenueData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <XAxis
                                        dataKey="name"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: '#64748b', fontSize: 12 }}
                                        dy={10}
                                    />
                                    <YAxis
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: '#64748b', fontSize: 12 }}
                                    />
                                    <Tooltip
                                        contentStyle={{
                                            borderRadius: '12px',
                                            border: 'none',
                                            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                                            padding: '0.75rem 1rem'
                                        }}
                                    />
                                    <CartesianGrid vertical={false} stroke="#f1f5f9" strokeDasharray="3 3" />
                                    <Area
                                        type="monotone"
                                        dataKey="income"
                                        stroke="#6366f1"
                                        strokeWidth={3}
                                        fillOpacity={1}
                                        fill="url(#colorRevenue)"
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        ) : (
                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', color: '#64748b' }}>
                                No revenue data available
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Responsive Styles */}
            <style>{`
                @media (min-width: 1024px) {
                    div[style*="grid-template-columns: 1fr"] {
                        grid-template-columns: repeat(2, 1fr) !important;
                    }
                    .business-table-card {
                        grid-column: 1;
                    }
                    .revenue-chart-card {
                        grid-column: 2;
                    }
                }
            `}</style>
        </div>
    );
};

export default OwnerDashboard;