import React from 'react';

const MyTasks = () => {
    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
            <h1 style={{
                fontSize: '2rem',
                marginBottom: '1.5rem',
                background: 'linear-gradient(to right, var(--text-primary), var(--primary))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
            }}>
                My Tasks
            </h1>
            <div className="card glass-card" style={{ padding: '3rem', textAlign: 'center', border: '1px dashed #cbd5e0' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✅</div>
                <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>No Pending Tasks</h2>
                <p style={{ color: 'var(--text-secondary)' }}>You have no tasks assigned at the moment. Enjoy your day!</p>
            </div>
        </div>
    );
};

export default MyTasks;
