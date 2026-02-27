import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

const EmployeeLayout = () => {
    return (
        <div style={{ minHeight: '100vh', background: 'var(--bg-body)', display: 'flex', flexDirection: 'column' }}>
            <Navbar />
            <main style={{
                flex: 1,
                width: '100%',
                maxWidth: '1280px',
                margin: '0 auto',
                padding: '2rem 1.5rem',
                boxSizing: 'border-box'
            }}>
                <Outlet />
            </main>
        </div>
    );
};

export default EmployeeLayout;
