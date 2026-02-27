import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

import { User, Mail, Lock, Briefcase, Eye, EyeOff } from 'lucide-react';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('EMPLOYEE');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log('Form submitted!');
        console.log('Current window location:', window.location.origin);
        setError('');
        setLoading(true);

        // Test if backend is reachable first
        try {
            console.log('Testing backend connection...');
            const testResponse = await fetch('http://localhost:8081/api/auth/register', {
                method: 'OPTIONS'
            });
            console.log('OPTIONS request result:', testResponse.status);
        } catch (optionsError) {
            console.log('OPTIONS request failed:', optionsError.message);
        }

        try {
            console.log('Sending registration data:', {
                name,
                email,
                password,
                role,
                active: true,
                approved: false
            });

            const response = await fetch('http://localhost:8081/api/auth/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name,
                    email,
                    password,
                    role,
                    active: true,
                    approved: false
                })
            });

            if (response.ok) {
                console.log('Registration successful!');
                alert('Registration successful! Please wait for Owner approval before logging in.');
                navigate('/login');
            } else {
                const errorData = await response.text();
                console.log('Registration failed:', errorData);
                setError(`Registration failed: ${response.status}`);
            }
        } catch (err) {
            const errorMsg =
                err.response?.data?.message ||
                err.message ||
                'Registration failed';

            const status = err.response?.status
                ? ` (Status: ${err.response.status})`
                : '';

            setError(errorMsg + status);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            style={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)',
                padding: '1.5rem',
                position: 'relative',
                overflow: 'hidden'
            }}
        >
            {/* Background Decoration */}
            <div style={{
                position: 'absolute',
                top: '-10%',
                left: '-10%',
                width: '500px',
                height: '500px',
                background: 'rgba(99, 102, 241, 0.2)',
                borderRadius: '50%',
                filter: 'blur(80px)',
                zIndex: 0
            }} />

            <div className="card glass-card" style={{
                width: '100%',
                maxWidth: '480px',
                background: 'rgba(255, 255, 255, 0.95)',
                zIndex: 1
            }}>
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <h2 style={{
                        color: '#1e293b',
                        fontSize: '2rem',
                        fontWeight: 700,
                        marginBottom: '0.5rem'
                    }}>
                        Create Account
                    </h2>
                    <p style={{ color: '#64748b' }}>
                        Join BizNest today
                    </p>
                </div>

                {error && (
                    <div className="animate-fade-in" style={{
                        padding: '1rem',
                        marginBottom: '1.5rem',
                        background: '#fef2f2',
                        border: '1px solid #fecaca',
                        color: '#991b1b',
                        borderRadius: '12px',
                        fontSize: '0.9rem'
                    }}>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    {/* Full Name */}
                    <div className="input-group">
                        <label className="input-label">Full Name</label>
                        <div style={{ position: 'relative' }}>
                            <User
                                size={20}
                                style={{
                                    position: 'absolute',
                                    left: '16px',
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    color: '#94a3b8'
                                }}
                            />
                            <input
                                type="text"
                                className="input-field"
                                style={{ paddingLeft: '48px', height: '48px' }}
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="John Doe"
                                required
                            />
                        </div>
                    </div>

                    {/* Email */}
                    <div className="input-group">
                        <label className="input-label">Email Address</label>
                        <div style={{ position: 'relative' }}>
                            <Mail
                                size={20}
                                style={{
                                    position: 'absolute',
                                    left: '16px',
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    color: '#94a3b8'
                                }}
                            />
                            <input
                                type="email"
                                className="input-field"
                                style={{ paddingLeft: '48px', height: '48px' }}
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="name@company.com"
                                required
                            />
                        </div>
                    </div>

                    {/* Password */}
                    <div className="input-group">
                        <label className="input-label">Password</label>
                        <div style={{ position: 'relative' }}>
                            <Lock
                                size={20}
                                style={{
                                    position: 'absolute',
                                    left: '16px',
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    color: '#94a3b8'
                                }}
                            />

                            <input
                                type={showPassword ? 'text' : 'password'}
                                className="input-field"
                                style={{
                                    paddingLeft: '48px',
                                    paddingRight: '48px',
                                    height: '48px'
                                }}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                required
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                style={{
                                    position: 'absolute',
                                    right: '16px',
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    color: '#94a3b8',
                                    cursor: 'pointer'
                                }}
                            >
                                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div>
                    </div>

                    {/* Role */}
                    <div className="input-group">
                        <label className="input-label">Role</label>
                        <div style={{ position: 'relative' }}>
                            <Briefcase
                                size={20}
                                style={{
                                    position: 'absolute',
                                    left: '16px',
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    color: '#94a3b8'
                                }}
                            />
                            <select
                                className="input-field"
                                style={{ paddingLeft: '48px', height: '48px' }}
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                            >
                                <option value="EMPLOYEE">Employee</option>
                                <option value="MANAGER">Manager</option>
                                <option value="OWNER">Owner</option>
                            </select>
                        </div>
                    </div>

                    <div style={{ margin: '2rem 0' }}>
                        <button
                            type="submit"
                            className="btn btn-primary"
                            style={{ width: '100%', height: '52px', fontSize: '1rem' }}
                            disabled={loading}
                        >
                            {loading ? 'Creating Account...' : 'Create Account'}
                        </button>
                    </div>

                    <div style={{ textAlign: 'center' }}>
                        <Link
                            to="/login"
                            style={{
                                color: 'var(--primary)',
                                textDecoration: 'none',
                                fontWeight: 600
                            }}
                        >
                            Already have an account? Sign In
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Register;
