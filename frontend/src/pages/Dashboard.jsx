import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { Search, Bell, User } from 'lucide-react';

const Dashboard = () => {
    const username = localStorage.getItem('username') || "Student";

    return (
        <div style={{ minHeight: '100vh', display: 'flex', background: '#f8fafc', color: '#1e293b' }}>
            {/* Background patterns */}
            <div className="bg-hero-pattern" style={{ position: 'fixed', inset: 0, opacity: 0.6, pointerEvents: 'none', zIndex: 0 }} />
            <div className="bg-grid" style={{ position: 'fixed', inset: 0, opacity: 0.03, pointerEvents: 'none', zIndex: 0 }} />

            {/* Fixed Sidebar */}
            <Sidebar />

            <div style={{ marginLeft: '256px', flex: 1, display: 'flex', flexDirection: 'column', position: 'relative', zIndex: 10 }}>
                {/* Header */}
                <header style={{
                    height: '72px',
                    background: 'rgba(255,255,255,0.8)',
                    backdropFilter: 'blur(12px)',
                    borderBottom: '1px solid rgba(0,0,0,0.06)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0 32px',
                    position: 'sticky',
                    top: 0,
                    zIndex: 40
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <h2 style={{ fontSize: '18px', fontWeight: 800, color: '#1e293b', margin: 0, letterSpacing: '-0.3px' }}>
                            System <span className="gradient-text">Online</span>
                        </h2>
                        <div style={{ height: '20px', width: '1px', background: 'rgba(0,0,0,0.1)' }} />
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981', boxShadow: '0 0 10px rgba(16,185,129,0.3)' }} />
                            <span style={{ fontSize: '13px', fontWeight: 600, color: '#64748b' }}>Live Mode</span>
                        </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                        <div style={{ position: 'relative' }}>
                            <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                            <input
                                type="text"
                                placeholder="Search information..."
                                style={{
                                    background: 'rgba(0,0,0,0.03)',
                                    border: '1px solid rgba(0,0,0,0.06)',
                                    borderRadius: '12px',
                                    padding: '10px 16px 10px 40px',
                                    color: '#1e293b',
                                    fontSize: '13px',
                                    width: '240px',
                                    transition: 'all 0.2s'
                                }}
                                className="input-glow"
                            />
                        </div>
                        <button style={{ width: '40px', height: '40px', borderRadius: '12px', border: '1px solid rgba(0,0,0,0.06)', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b', cursor: 'pointer', transition: 'all 0.2s' }}
                            onMouseOver={e => { e.currentTarget.style.borderColor = 'rgba(124,58,237,0.3)'; e.currentTarget.style.color = '#7c3aed'; }}
                            onMouseOut={e => { e.currentTarget.style.borderColor = 'rgba(0,0,0,0.06)'; e.currentTarget.style.color = '#64748b'; }}>
                            <Bell size={18} />
                        </button>
                        {/* Avatar */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '6px 12px', borderRadius: '12px', background: 'rgba(0,0,0,0.03)', border: '1px solid rgba(0,0,0,0.06)', cursor: 'pointer' }}>
                            <div style={{ width: '30px', height: '30px', borderRadius: '9px', background: 'linear-gradient(135deg,#7c3aed,#6d28d9)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
                                <User size={16} />
                            </div>
                            <div>
                                <div style={{ fontSize: '12px', fontWeight: 700, color: '#1e293b', lineHeight: 1, textTransform: 'capitalize' }}>{username}</div>
                                <div style={{ fontSize: '10px', color: '#64748b', marginTop: '2px' }}>Student</div>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <div style={{ flex: 1, padding: '32px', position: 'relative', zIndex: 1, overflowY: 'auto' }}>
                    <Outlet />
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
