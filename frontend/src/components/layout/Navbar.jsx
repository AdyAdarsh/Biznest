import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
    LayoutDashboard,
    Briefcase,
    DollarSign,
    Users,
    FileText,
    Settings,
    LogOut,
    Bell,
    Menu,
    X,
    ClipboardList,
    Calendar,
    ChevronDown
} from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const roleLinks = {
        OWNER: [
            { path: '/owner', label: 'Dashboard', icon: LayoutDashboard },
            { path: '/owner/businesses', label: 'Businesses', icon: Briefcase },
            { path: '/owner/users', label: 'Users', icon: Users },
            { path: '/owner/reports', label: 'Reports', icon: FileText },
            { path: '/owner/settings', label: 'Settings', icon: Settings },
        ],
        MANAGER: [
            { path: '/manager', label: 'Dashboard', icon: LayoutDashboard },
            { path: '/manager/business', label: 'My Business', icon: Briefcase },
            { path: '/manager/employees', label: 'Employees', icon: Users },
            { path: '/manager/finance', label: 'Finances', icon: DollarSign },
        ],
        EMPLOYEE: [
            { path: '/employee', label: 'Dashboard', icon: LayoutDashboard },
            { path: '/employee/tasks', label: 'My Tasks', icon: ClipboardList },
            { path: '/employee/schedule', label: 'Schedule', icon: Calendar },
            { path: '/employee/salary', label: 'My Salary', icon: FileText },
        ]
    };

    const navLinks = roleLinks[user?.role] || [];

    return (
        <nav style={{
            background: 'rgba(255, 255, 255, 0.85)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            borderBottom: '1px solid rgba(226, 232, 240, 0.8)',
            position: 'sticky',
            top: 0,
            zIndex: 100
        }}>
            <div style={{
                maxWidth: '1280px',
                margin: '0 auto',
                padding: '0 1.5rem',
                height: '70px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}>
                {/* Logo and Brand */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{
                        width: '32px',
                        height: '32px',
                        background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))',
                        borderRadius: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontWeight: 'bold',
                        fontSize: '1.2rem'
                    }}>
                        B
                    </div>
                    <span style={{
                        fontSize: '1.25rem',
                        fontWeight: '700',
                        background: 'linear-gradient(to right, var(--primary-dark), var(--primary))',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        letterSpacing: '-0.02em'
                    }}>
                        BizNest
                    </span>
                </div>

                {/* Desktop Navigation */}
                <div className="desktop-nav" style={{
                    display: 'none',
                    gap: '0.5rem',
                    alignItems: 'center',
                    background: 'rgba(241, 245, 249, 0.5)',
                    padding: '0.375rem',
                    borderRadius: '12px',
                    border: '1px solid rgba(255,255,255,0.5)'
                }}>
                    <style>
                        {`
                            @media (min-width: 1024px) {
                                .desktop-nav { display: flex !important; }
                                .mobile-menu-btn { display: none !important; }
                            }
                            @media (max-width: 1023px) {
                                .desktop-nav { display: none !important; }
                                .mobile-menu-btn { display: block !important; }
                            }
                        `}
                    </style>
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.path}
                            to={link.path}
                            end={link.path === '/owner' || link.path === '/manager' || link.path === '/employee'}
                            style={({ isActive }) => ({
                                display: 'flex',
                                alignItems: 'center',
                                padding: '0.5rem 1rem',
                                textDecoration: 'none',
                                color: isActive ? 'var(--primary-dark)' : 'var(--text-secondary)',
                                fontWeight: isActive ? 600 : 500,
                                borderRadius: '8px',
                                background: isActive ? 'white' : 'transparent',
                                boxShadow: isActive ? '0 1px 2px rgba(0,0,0,0.05)' : 'none',
                                transition: 'all 0.2s ease',
                                fontSize: '0.9rem'
                            })}
                        >
                            <link.icon size={16} style={{ marginRight: '0.5rem' }} />
                            {link.label}
                        </NavLink>
                    ))}
                </div>

                {/* Right Side: User & Actions */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                    <button style={{
                        position: 'relative',
                        color: 'var(--text-secondary)',
                        transition: 'color 0.2s'
                    }}>
                        <Bell size={20} />
                        <span style={{
                            position: 'absolute',
                            top: -2,
                            right: -2,
                            width: '8px',
                            height: '8px',
                            background: 'var(--danger)',
                            borderRadius: '50%',
                            border: '2px solid white'
                        }} />
                    </button>

                    <div style={{
                        height: '32px',
                        width: '1px',
                        background: '#e2e8f0'
                    }} />

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{ textAlign: 'right', display: 'none', md: { display: 'block' } }} className="user-info">
                            <style>{`@media (min-width: 768px) { .user-info { display: block !important; } }`}</style>
                            <p style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.2 }}>
                                {user?.name || 'User'}
                            </p>
                            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.2 }}>
                                {user?.role ? user.role.charAt(0) + user.role.slice(1).toLowerCase() : ''}
                            </p>
                        </div>

                        <div style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '12px',
                            background: 'linear-gradient(135deg, var(--primary-light), #e0e7ff)',
                            color: 'var(--primary)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '1rem',
                            fontWeight: '700',
                            border: '2px solid white',
                            boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                        }}>
                            {user?.name?.charAt(0) || 'U'}
                        </div>
                    </div>

                    <button
                        onClick={logout}
                        title="Logout"
                        style={{
                            color: 'var(--text-secondary)',
                            padding: '0.5rem',
                            borderRadius: '8px',
                            transition: 'all 0.2s'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.background = '#f1f5f9';
                            e.currentTarget.style.color = 'var(--danger)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.background = 'transparent';
                            e.currentTarget.style.color = 'var(--text-secondary)';
                        }}
                    >
                        <LogOut size={20} />
                    </button>

                    {/* Mobile Menu Button */}
                    <button
                        className="mobile-menu-btn"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        style={{ color: 'var(--text-primary)' }}
                    >
                        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation Dropdown */}
            {
                mobileMenuOpen && (
                    <div style={{
                        position: 'absolute',
                        top: '70px',
                        left: 0,
                        right: 0,
                        background: 'rgba(255, 255, 255, 0.95)',
                        backdropFilter: 'blur(10px)',
                        borderTop: '1px solid #E2E8F0',
                        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                        padding: '1rem',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.5rem',
                        animation: 'fadeIn 0.2s ease-out'
                    }}>
                        {navLinks.map((link) => (
                            <NavLink
                                key={link.path}
                                to={link.path}
                                onClick={() => setMobileMenuOpen(false)}
                                end={link.path === '/owner' || link.path === '/manager' || link.path === '/employee'}
                                style={({ isActive }) => ({
                                    display: 'flex',
                                    alignItems: 'center',
                                    padding: '1rem',
                                    textDecoration: 'none',
                                    color: isActive ? 'var(--primary)' : 'var(--text-secondary)',
                                    fontWeight: isActive ? 600 : 500,
                                    borderRadius: '12px',
                                    background: isActive ? 'var(--primary-light)' : 'transparent',
                                })}
                            >
                                <link.icon size={20} style={{ marginRight: '1rem' }} />
                                {link.label}
                            </NavLink>
                        ))}
                    </div>
                )
            }
        </nav >
    );
};

export default Navbar;
