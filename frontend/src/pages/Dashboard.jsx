import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { Search, Bell, User } from 'lucide-react';

const Dashboard = () => {
    return (
        <div style={{ minHeight: '100vh', display: 'flex', background: 'linear-gradient(135deg, #050507 0%, #08050f 100%)' }}>
            {/* Fixed Sidebar */}
            <Sidebar />

            {/* Main Content — offset by sidebar width */}
            <main style={{ flex: 1, marginLeft: '256px', display: 'flex', flexDirection: 'column', minHeight: '100vh', position: 'relative' }}>

                {/* Ambient Glows */}
                <div style={{ position: 'fixed', top: '15%', left: '50%', width: '500px', height: '500px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%)', pointerEvents: 'none', zIndex: 0, transform: 'translateX(-50%)' }} />
                <div style={{ position: 'fixed', bottom: '10%', right: '5%', width: '400px', height: '400px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(99,102,241,0.05) 0%, transparent 70%)', pointerEvents: 'none', zIndex: 0 }} />

                {/* Sticky Header */}
                <header style={{
                    position: 'sticky', top: 0, zIndex: 40,
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    padding: '0 36px', height: '64px',
                    background: 'rgba(5,5,7,0.85)',
                    backdropFilter: 'blur(20px)',
                    borderBottom: '1px solid rgba(255,255,255,0.06)'
                }}>
                    {/* Search */}
                    <div style={{ position: 'relative' }}>
                        <Search size={15} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#4b5563' }} />
                        <input
                            type="text"
                            placeholder="Search anything…"
                            className="input-glow"
                            style={{ width: '280px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '10px 14px 10px 38px', color: '#f1f0f7', fontSize: '13px', outline: 'none' }}
                        />
                    </div>

                    {/* Right Controls */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        {/* Status */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 12px', borderRadius: '99px', background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)', fontSize: '11px', fontWeight: 600, color: '#34d399' }}>
                            <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#10b981', boxShadow: '0 0 6px #10b981' }} />
                            System Online
                        </div>

                        {/* Bell */}
                        <button style={{ position: 'relative', width: '40px', height: '40px', borderRadius: '11px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#9ca3af' }}>
                            <Bell size={17} />
                            <div style={{ position: 'absolute', top: '8px', right: '9px', width: '6px', height: '6px', borderRadius: '50%', background: '#8b5cf6', boxShadow: '0 0 6px #8b5cf6' }} />
                        </button>

                        {/* Avatar */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '6px 12px', borderRadius: '12px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', cursor: 'pointer' }}>
                            <div style={{ width: '30px', height: '30px', borderRadius: '9px', background: 'linear-gradient(135deg,#8b5cf6,#6d28d9)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: 800, color: '#fff' }}>JD</div>
                            <div>
                                <div style={{ fontSize: '12px', fontWeight: 700, color: '#f1f0f7', lineHeight: 1 }}>John Doe</div>
                                <div style={{ fontSize: '10px', color: '#6b7280', marginTop: '2px' }}>Student</div>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <div style={{ flex: 1, padding: '32px', position: 'relative', zIndex: 1, overflowY: 'auto' }}>
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
