import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import {
    Users,
    DollarSign,
    TrendingUp,
    PieChart as PieChartIcon
} from 'lucide-react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
    PieChart,
    Pie,
    Cell,
    Legend
} from 'recharts';
import { Link } from 'react-router-dom';

const ManagerDashboard = () => {
    const [stats, setStats] = useState({
        totalEmployees: 0,
        monthlySales: 0
    });
    const [monthlyData, setMonthlyData] = useState([]);
    const [categoryData, setCategoryData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                // Fetch Stats
                const [summaryRes, employeesRes] = await Promise.all([
                    api.get('/finance/my-summary').catch(() => ({ data: { totalIncome: 0 } })),
                    api.get('/employees/my-business').catch(() => ({ data: [] }))
                ]);

                setStats(prev => ({
                    ...prev,
                    monthlySales: summaryRes.data.totalIncome || 0,
                    totalEmployees: employeesRes.data.length || 0
                }));

                // Fetch Charts
                const [monthlyRes, categoryRes] = await Promise.all([
                    api.get('/finance/my-chart/monthly').catch(() => ({ data: [] })),
                    api.get('/finance/my-chart/category').catch(() => ({ data: [] }))
                ]);

                setMonthlyData(Array.isArray(monthlyRes?.data) ? monthlyRes.data : []);
                setCategoryData(Array.isArray(categoryRes?.data) ? categoryRes.data : []);

            } catch (error) {
                console.error("Dashboard data fetch error", error);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d'];

    // eslint-disable-next-line no-unused-vars
    const StatCard = ({ title, value, icon: Icon, color, gradient }) => (
        <div className="card" style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            background: 'white',
            border: '1px solid rgba(255,255,255,0.6)'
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
        </div>
    );

    if (loading) return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '400px' }}>
            <div className="animate-spin" style={{ width: '40px', height: '40px', border: '3px solid var(--primary-light)', borderTopColor: 'var(--primary)', borderRadius: '50%' }}></div>
        </div>
    );

    return (
        <div>
            <div style={{ marginBottom: '2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{
                        fontSize: '2rem',
                        marginBottom: '0.5rem',
                        background: 'linear-gradient(to right, var(--text-primary), var(--primary))',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}>
                        Manager Dashboard
                    </h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Overview of your business performance</p>
                </div>
                <Link to="/manager/finance" className="btn btn-primary" style={{
                    textDecoration: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                }}>
                    <button className="flex items-center gap-2">
                        <span className="text-lg">₹</span>  {/* Rupee sign */}
                        <span>Add Finance</span>
                    </button>
                </Link>
            </div>

            {/* Stats Grid */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '1.5rem',
                marginBottom: '2.5rem'
            }}>
                <StatCard
                    title="Total Employees"
                    value={stats.totalEmployees}
                    icon={Users}
                    color="#1565D8"
                    gradient="linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)"
                />
                <StatCard
                    title="Total Revenue"
                    value={`₹${stats.monthlySales.toLocaleString()}`}
                    icon={DollarSign}
                    color="#38A169"
                    gradient="linear-gradient(135deg, #10b981 0%, #059669 100%)"
                />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '1.5rem' }}>
                {/* Financial Overview Chart */}
                <div className="card" style={{ gridColumn: 'span 12', lg: { gridColumn: 'span 8' } }}>
                    <style>{`@media (min-width: 1024px) { .card:nth-of-type(1) { grid-column: span 8; } }`}</style>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Financial Overview</h3>
                    <div style={{ height: '350px', width: '100%' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={monthlyData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} dy={10} />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#64748b' }}
                                    tickFormatter={(value) => {
                                        if (value >= 1000) return `₹${(value / 1000).toFixed(1)}k`;
                                        return `₹${value}`;
                                    }}
                                />

                                <Tooltip
                                    contentStyle={{
                                        borderRadius: '12px',
                                        border: 'none',
                                        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
                                    }}
                                />
                                <CartesianGrid vertical={false} stroke="#f1f5f9" strokeDasharray="3 3" />
                                <Area type="monotone" dataKey="income" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorIncome)" />
                                <Area type="monotone" dataKey="expense" stroke="#ef4444" strokeWidth={3} fillOpacity={1} fill="url(#colorExpense)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Expense Breakdown Pie Chart */}
                <div className="card" style={{ gridColumn: 'span 12', lg: { gridColumn: 'span 4' } }}>
                    <style>{`@media (min-width: 1024px) { .card:nth-of-type(2) { grid-column: span 4; } }`}</style>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Expense Breakdown</h3>
                    <div style={{ height: '350px', width: '100%' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={categoryData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {categoryData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} strokeWidth={0} />
                                    ))}
                                </Pie>
                                <Tooltip formatter={(value) => `₹${value}`} />
                                <Legend verticalAlign="bottom" height={36} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ManagerDashboard;
