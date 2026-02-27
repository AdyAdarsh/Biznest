// import React from 'react';
// import { NavLink } from 'react-router-dom';
// import { useAuth } from '../../context/AuthContext';
// import {
//     LayoutDashboard,
//     Briefcase,
//     Users,
//     Package,
//     FileText,
//     Settings,
//     LogOut,
//     Menu,
//     X,
//     ClipboardList,
//     Calendar
// } from 'lucide-react';

// const Sidebar = ({ isOpen, toggleSidebar }) => {
//     const { user, logout } = useAuth();

//     const roleLinks = {
//         OWNER: [
//             { path: '/owner', label: 'Owner Dashboard', icon: LayoutDashboard },
//             { path: '/owner/businesses', label: 'Manage Businesses', icon: Briefcase },
//             { path: '/owner/users', label: 'User Management', icon: Users },
//             { path: '/owner/reports', label: 'Reports', icon: FileText },

//         ],
//         MANAGER: [
//             { path: '/manager', label: 'Manager Dashboard', icon: LayoutDashboard },
//             { path: '/manager/business', label: 'My Business', icon: Briefcase },
//             { path: '/manager/employees', label: 'Employee Management', icon: Users },
//         ],
//         EMPLOYEE: [
//             { path: '/employee', label: 'Dashboard', icon: LayoutDashboard },
//             { path: '/employee/tasks', label: 'My Tasks', icon: ClipboardList },
//             { path: '/employee/schedule', label: 'Schedule', icon: Calendar },
//         ]
//     };

//     const links = roleLinks[user?.role] || [];

//     // Mobile stylesheet
//     const mobileStyle = isOpen ? { transform: 'translateX(0)' } : { transform: 'translateX(-100%)' };

//     return (
//         <>
//             <div className={`sidebar ${isOpen ? 'open' : ''}`} style={{
//                 width: '260px',
//                 height: '100vh',
//                 background: 'linear-gradient(180deg, #1565D8 0%, #0F4CB5 100%)',
//                 color: 'white',
//                 position: 'fixed',
//                 left: 0,
//                 top: 0,
//                 zIndex: 1000,
//                 display: 'flex',
//                 flexDirection: 'column',
//                 transition: 'transform 0.3s ease-in-out',
//                 ...mobileStyle
//             }}>
//                 <div style={{ padding: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//                     <h2 style={{ color: 'white', margin: 0 }}>BizNest</h2>
//                     <button
//                         onClick={toggleSidebar}
//                         style={{ background: 'none', border: 'none', color: 'white', display: 'none' }} // Visible only on mobile
//                         className="mobile-close-btn"
//                     >
//                         <X size={24} />
//                     </button>
//                 </div>

//                 <nav style={{ flex: 1, padding: '0 1rem' }}>
//                     <ul style={{ listStyle: 'none' }}>
//                         {links.map((link) => (
//                             <li key={link.path} style={{ marginBottom: '0.5rem' }}>
//                                 <NavLink
//                                     to={link.path}
//                                     end={link.path.split('/').length > 2} // Exact match only for root
//                                     style={({ isActive }) => ({
//                                         display: 'flex',
//                                         alignItems: 'center',
//                                         padding: '0.75rem 1rem',
//                                         textDecoration: 'none',
//                                         color: isActive ? '#1565D8' : 'rgba(255,255,255,0.7)',
//                                         background: isActive ? 'white' : 'transparent',
//                                         borderRadius: '8px',
//                                         fontWeight: 500,
//                                         transition: 'all 0.2s'
//                                     })}
//                                 >
//                                     <link.icon size={20} style={{ marginRight: '0.75rem' }} />
//                                     {link.label}
//                                 </NavLink>
//                             </li>
//                         ))}
//                     </ul>
//                 </nav>

//                 <div style={{ padding: '2rem' }}>
//                     <button
//                         onClick={logout}
//                         style={{
//                             display: 'flex',
//                             alignItems: 'center',
//                             width: '100%',
//                             padding: '0.75rem 1rem',
//                             background: 'rgba(255,255,255,0.1)',
//                             border: 'none',
//                             borderRadius: '8px',
//                             color: 'white',
//                             cursor: 'pointer',
//                             transition: 'background 0.2s'
//                         }}
//                         onMouseEnter={(e) => e.target.style.background = 'rgba(255,255,255,0.2)'}
//                         onMouseLeave={(e) => e.target.style.background = 'rgba(255,255,255,0.1)'}
//                     >
//                         <LogOut size={20} style={{ marginRight: '0.75rem' }} />
//                         Logout
//                     </button>
//                 </div>
//             </div>

//             {isOpen && (
//                 <div
//                     style={{
//                         position: 'fixed',
//                         top: 0,
//                         left: 0,
//                         right: 0,
//                         bottom: 0,
//                         background: 'rgba(0,0,0,0.5)',
//                         zIndex: 900
//                     }}
//                     className="mobile-overlay"
//                     onClick={toggleSidebar}
//                 />
//             )}
//         </>
//     );
// };

// export default Sidebar;
