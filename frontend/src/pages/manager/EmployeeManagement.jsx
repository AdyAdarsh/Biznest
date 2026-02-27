import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const EmployeeManagement = () => {
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchEmployees();
    }, []);

    const fetchEmployees = async () => {
        try {
            const response = await api.get('/employees/my-business');
            setEmployees(response.data);
        } catch (error) {
            console.error("Failed to fetch employees", error);
        } finally {
            setLoading(false);
        }
    };

    const paySalary = async (employee) => {
        const amount = prompt(`Enter salary amount for ${employee.userName}:`, employee.salary || 0);
        if (!amount) return;

        const description = prompt(`Enter description (e.g. Salary for Nov):`, `Salary for ${employee.userName}`);

        try {
            await api.post('/finance/my-record', {
                type: 'EXPENSE',
                amount: parseFloat(amount),
                category: 'SALARY',
                description: description || `Salary for ${employee.userName}`,
                relatedUserId: employee.userId,
                transactionDate: new Date().toISOString().split('T')[0]
            });
            alert('Salary recorded successfully!');
        } catch (error) {
            console.error(error);
            alert('Failed to record salary.');
        }
    };

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <h1 style={{
                fontSize: '2rem',
                marginBottom: '0.5rem',
                background: 'linear-gradient(to right, var(--text-primary), var(--primary))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
            }}>
                Employee Management
            </h1>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem' }}>Manage your team and payroll</p>

            {loading ? (
                <div className="card"><p>Loading...</p></div>
            ) : (
                <div className="card" style={{ padding: '0', background: 'transparent', boxShadow: 'none', border: 'none' }}>
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0 0.75rem' }}>
                            <thead>
                                <tr style={{ textAlign: 'left' }}>
                                    <th style={{ padding: '0 1rem', color: 'var(--text-secondary)', fontWeight: 600, fontSize: '0.875rem' }}>NAME</th>
                                    <th style={{ padding: '0 1rem', color: 'var(--text-secondary)', fontWeight: 600, fontSize: '0.875rem' }}>EMAIL</th>
                                    <th style={{ padding: '0 1rem', color: 'var(--text-secondary)', fontWeight: 600, fontSize: '0.875rem' }}>POSITION</th>
                                    <th style={{ padding: '0 1rem', color: 'var(--text-secondary)', fontWeight: 600, fontSize: '0.875rem' }}>STATUS</th>
                                    <th style={{ padding: '0 1rem', color: 'var(--text-secondary)', fontWeight: 600, fontSize: '0.875rem', width: '150px' }}>ACTIONS</th>
                                </tr>
                            </thead>
                            <tbody>
                                {employees.map((employee) => (
                                    <tr key={employee.employeeId} style={{
                                        background: 'white',
                                        boxShadow: '0 2px 4px rgba(0,0,0,0.02)',
                                        transition: 'transform 0.2s',
                                        borderRadius: '12px'
                                    }}>
                                        <td style={{ padding: '1.25rem 1rem', borderTopLeftRadius: '12px', borderBottomLeftRadius: '12px', fontWeight: 600 }}>{employee.userName}</td>
                                        <td style={{ padding: '1.25rem 1rem', color: 'var(--text-secondary)' }}>{employee.userEmail}</td>
                                        <td style={{ padding: '1.25rem 1rem' }}>
                                            <span style={{
                                                padding: '0.25rem 0.75rem',
                                                borderRadius: '6px',
                                                fontSize: '0.875rem',
                                                background: '#f8fafc',
                                                color: 'var(--text-secondary)',
                                                border: '1px solid #e2e8f0'
                                            }}>
                                                {employee.position}
                                            </span>
                                        </td>
                                        <td style={{ padding: '1.25rem 1rem' }}>
                                            <span style={{
                                                padding: '0.35rem 0.85rem',
                                                borderRadius: '9999px',
                                                fontSize: '0.75rem',
                                                fontWeight: 700,
                                                background: employee.status === 'ACTIVE' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                                                color: employee.status === 'ACTIVE' ? '#059669' : '#dc2626',
                                                border: `1px solid ${employee.status === 'ACTIVE' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)'}`
                                            }}>
                                                {employee.status}
                                            </span>
                                        </td>
                                        <td style={{ padding: '1.25rem 1rem', borderTopRightRadius: '12px', borderBottomRightRadius: '12px' }}>
                                            <button
                                                onClick={() => paySalary(employee)}
                                                className="btn"
                                                style={{
                                                    padding: '0.5rem 1rem',
                                                    background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
                                                    color: 'white',
                                                    border: 'none',
                                                    borderRadius: '8px',
                                                    cursor: 'pointer',
                                                    fontSize: '0.875rem',
                                                    fontWeight: 500,
                                                    boxShadow: '0 4px 6px -1px rgba(59, 130, 246, 0.3)'
                                                }}
                                            >
                                                Pay Salary
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                                {employees.length === 0 && (
                                    <tr>
                                        <td colSpan="5" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                                            No employees found under your management.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};

export default EmployeeManagement;
