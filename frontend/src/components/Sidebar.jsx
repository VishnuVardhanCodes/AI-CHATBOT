import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { MessageSquare, BarChart3, Settings, BrainCircuit, LogOut, ChevronRight, Zap, User } from 'lucide-react';

const navItems = [
  { path: '/dashboard/chat', label: 'Chatbot', icon: <MessageSquare size={17} />, badge: 'Live' }
];

const Sidebar = () => {
  const navigate = useNavigate();
  const username = localStorage.getItem('username') || "Student";

  const handleLogout = () => {
    localStorage.removeItem('username');
    navigate('/login');
  };

  return (
    <aside style={{
      position: 'fixed', top: 0, left: 0, bottom: 0, width: '256px', zIndex: 50,
      background: '#ffffff',
      borderRight: '1px solid rgba(0,0,0,0.06)',
      display: 'flex',
      flexDirection: 'column',
      boxShadow: '4px 0 24px rgba(0,0,0,0.02)'
    }}>
      {/* Top shine */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg, transparent, rgba(124,58,237,0.2), transparent)' }} />

      {/* Logo */}
      <div style={{ padding: '24px 20px 20px', borderBottom: '1px solid rgba(0,0,0,0.04)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'linear-gradient(135deg, #7c3aed, #6d28d9)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 6px 18px rgba(124,58,237,0.3)' }}>
            <BrainCircuit size={20} color="#fff" />
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: '16px', color: '#1e293b', letterSpacing: '-0.3px' }}>XAI Support</div>
            <div style={{ fontSize: '10px', color: '#64748b', fontWeight: 500 }}>Explainable AI</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '16px 12px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <div style={{ fontSize: '10px', color: '#94a3b8', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '2px', padding: '0 8px', marginBottom: '12px' }}>
          Navigation
        </div>

        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '11px 14px',
              borderRadius: '12px',
              textDecoration: 'none',
              fontSize: '14px',
              fontWeight: isActive ? 700 : 500,
              color: isActive ? '#7c3aed' : '#64748b',
              background: isActive ? 'rgba(124,58,237,0.08)' : 'transparent',
              borderLeft: isActive ? '3px solid #7c3aed' : '3px solid transparent',
              transition: 'all 0.2s',
              position: 'relative'
            })}
            onMouseOver={e => { if (!e.currentTarget.style.borderLeft.includes('#7c3aed')) { e.currentTarget.style.background = 'rgba(0,0,0,0.02)'; e.currentTarget.style.color = '#1e293b'; } }}
            onMouseOut={e => { if (!e.currentTarget.style.borderLeft.includes('#7c3aed')) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#64748b'; } }}
          >
            <span style={{ opacity: 0.85 }}>{item.icon}</span>
            <span style={{ flex: 1 }}>{item.label}</span>
            {item.badge && (
              <span style={{ fontSize: '9px', fontWeight: 700, padding: '2px 7px', borderRadius: '99px', background: 'rgba(124,58,237,0.15)', color: '#7c3aed' }}>
                {item.badge}
              </span>
            )}
            <ChevronRight size={13} style={{ opacity: 0.3 }} />
          </NavLink>
        ))}
      </nav>

      {/* XAI Badge */}
      <div style={{ margin: '0 12px', padding: '14px', borderRadius: '14px', background: 'rgba(124,58,237,0.04)', border: '1px solid rgba(124,58,237,0.1)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
          <Zap size={13} color="#7c3aed" />
          <span style={{ fontSize: '11px', fontWeight: 700, color: '#7c3aed' }}>XAI Powered</span>
        </div>
        <p style={{ fontSize: '11px', color: '#64748b', margin: 0, lineHeight: 1.5 }}>Every response shows full AI reasoning and confidence scores.</p>
      </div>

      {/* User */}
      <div style={{ padding: '16px 12px', borderTop: '1px solid rgba(0,0,0,0.04)', marginTop: '12px', background: 'rgba(248,250,252,0.5)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'linear-gradient(135deg,#7c3aed,#6d28d9)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', flexShrink: 0 }}>
            <User size={18} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: '13px', fontWeight: 700, color: '#1e293b', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{username}</div>
            <div style={{ fontSize: '11px', color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#10b981' }} />
              Online
            </div>
          </div>
          <button
            onClick={handleLogout}
            style={{ padding: '8px', borderRadius: '8px', border: 'none', background: 'transparent', color: '#94a3b8', cursor: 'pointer', transition: 'all 0.2s' }}
            onMouseOver={e => { e.currentTarget.style.background = 'rgba(239,68,68,0.08)'; e.currentTarget.style.color = '#ef4444'; }}
            onMouseOut={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#94a3b8'; }}
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
