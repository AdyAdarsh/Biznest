import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ProtectedRoute from './components/common/ProtectedRoute';
import OwnerLayout from './components/layout/OwnerLayout';
import ManagerLayout from './components/layout/ManagerLayout';
import EmployeeLayout from './components/layout/EmployeeLayout';

import OwnerDashboard from './pages/dashboards/OwnerDashboard';
import ManagerDashboard from './pages/dashboards/ManagerDashboard';
import EmployeeDashboard from './pages/dashboards/EmployeeDashboard';

import ManageBusinesses from './pages/owner/ManageBusinesses';
import UserManagement from './pages/owner/UserManagement';
import Reports from './pages/owner/Reports';
import Settings from './pages/owner/Settings';


// Manager Pages
import MyBusiness from './pages/manager/MyBusiness';
import EmployeeManagement from './pages/manager/EmployeeManagement';
import FinanceManagement from './pages/manager/FinanceManagement';

// Employee Pages
import MyTasks from './pages/employee/MyTasks';
import Schedule from './pages/employee/Schedule';
import MySalary from './pages/employee/MySalary';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />

          <Route path="/" element={<ProtectedRoute />}>
            {/* Owner Routes - Layout with Top Navigation */}
            <Route element={<ProtectedRoute allowedRoles={['OWNER']} />}>
              <Route element={<OwnerLayout />}>
                <Route path="owner" element={<OwnerDashboard />} />
                <Route path="owner/businesses" element={<ManageBusinesses />} />
                <Route path="owner/users" element={<UserManagement />} />
                <Route path="owner/reports" element={<Reports />} />
                <Route path="owner/settings" element={<Settings />} />
              </Route>
            </Route>

            {/* Manager Routes - Layout with Top Navigation */}
            <Route element={<ProtectedRoute allowedRoles={['MANAGER']} />}>
              <Route element={<ManagerLayout />}>
                <Route path="manager" element={<ManagerDashboard />} />
                <Route path="manager/business" element={<MyBusiness />} />
                <Route path="manager/employees" element={<EmployeeManagement />} />
                <Route path="manager/finance" element={<FinanceManagement />} />
              </Route>
            </Route>

            {/* Employee Routes - Layout with Top Navigation */}
            <Route element={<ProtectedRoute allowedRoles={['EMPLOYEE']} />}>
              <Route element={<EmployeeLayout />}>
                <Route path="employee" element={<EmployeeDashboard />} />
                <Route path="employee/tasks" element={<MyTasks />} />
                <Route path="employee/schedule" element={<Schedule />} />
                <Route path="employee/salary" element={<MySalary />} />
              </Route>
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
