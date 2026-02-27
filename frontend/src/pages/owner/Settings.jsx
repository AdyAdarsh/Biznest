import React from 'react';

const Settings = () => {
    return (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h1 style={{
                fontSize: '2rem',
                marginBottom: '1.5rem',
                background: 'linear-gradient(to right, var(--text-primary), var(--primary))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
            }}>
                Settings
            </h1>
            <div className="card glass-card" style={{ padding: '3rem', textAlign: 'center', border: '1px dashed #cbd5e0' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⚙️</div>
                <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Coming Soon</h2>
                <p style={{ color: 'var(--text-secondary)' }}>Application settings and configuration options will be available here.</p>
            </div>
        </div>
    );
};

export default Settings;
