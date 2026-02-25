import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { MessageSquare, BarChart3, Settings, BrainCircuit, LogOut, ChevronRight, Zap } from 'lucide-react';

const navItems = [
  { path: '/dashboard/chat', label: 'Chatbot', icon: <MessageSquare size={17} />, badge: 'Live' },
  { path: '/dashboard/analytics', label: 'Analytics', icon: <BarChart3 size={17} /> },
  { path: '/dashboard/settings', label: 'Settings', icon: <Settings size={17} /> }
];

const Sidebar = () => {
  const navigate = useNavigate();

  return (
    <aside style={{
      position: 'fixed', top: 0, left: 0, bottom: 0, width: '256px', zIndex: 50,
      background: 'rgba(6,6,8,0.95)',
      backdropFilter: 'blur(24px)',
      borderRight: '1px solid rgba(255,255,255,0.06)',
      display: 'flex',
      flexDirection: 'column'
    }}>
      {/* Top shine */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg, transparent, rgba(139,92,246,0.4), transparent)' }} />

      {/* Logo */}
      <div style={{ padding: '24px 20px 20px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'linear-gradient(135deg, #8b5cf6, #6d28d9)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 6px 18px rgba(139,92,246,0.4)' }}>
            <BrainCircuit size={20} color="#fff" />
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: '16px', color: '#f1f0f7', letterSpacing: '-0.3px' }}>XAI Support</div>
            <div style={{ fontSize: '10px', color: '#6b7280', fontWeight: 500 }}>Explainable AI</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '16px 12px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <div style={{ fontSize: '10px', color: '#374151', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '2px', padding: '0 8px', marginBottom: '8px' }}>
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
              color: isActive ? '#c4b5fd' : '#6b7280',
              background: isActive ? 'rgba(139,92,246,0.14)' : 'transparent',
              borderLeft: isActive ? '2px solid #8b5cf6' : '2px solid transparent',
              transition: 'all 0.2s',
              position: 'relative'
            })}
            onMouseOver={e => { if (!e.currentTarget.style.borderLeft.includes('#8b5cf6')) { e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; e.currentTarget.style.color = '#d1d5db'; } }}
            onMouseOut={e => { if (!e.currentTarget.style.borderLeft.includes('#8b5cf6')) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#6b7280'; } }}
          >
            <span style={{ opacity: 0.85 }}>{item.icon}</span>
            <span style={{ flex: 1 }}>{item.label}</span>
            {item.badge && (
              <span style={{ fontSize: '9px', fontWeight: 700, padding: '2px 7px', borderRadius: '99px', background: 'rgba(139,92,246,0.22)', color: '#c4b5fd', border: '1px solid rgba(139,92,246,0.3)' }}>
                {item.badge}
              </span>
            )}
            <ChevronRight size={13} style={{ opacity: 0.4 }} />
          </NavLink>
        ))}
      </nav>

      {/* XAI Badge */}
      <div style={{ margin: '0 12px', padding: '14px', borderRadius: '14px', background: 'linear-gradient(135deg, rgba(139,92,246,0.12), rgba(99,102,241,0.07))', border: '1px solid rgba(139,92,246,0.18)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
          <Zap size={13} color="#c4b5fd" />
          <span style={{ fontSize: '11px', fontWeight: 700, color: '#c4b5fd' }}>XAI Powered</span>
        </div>
        <p style={{ fontSize: '11px', color: '#6b7280', margin: 0, lineHeight: 1.5 }}>Every response shows full AI reasoning and confidence scores.</p>
      </div>

      {/* User */}
      <div style={{ padding: '16px 12px', borderTop: '1px solid rgba(255,255,255,0.05)', marginTop: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'linear-gradient(135deg,#8b5cf6,#6d28d9)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 800, color: '#fff', flexShrink: 0 }}>JD</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: '13px', fontWeight: 700, color: '#f1f0f7', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>John Doe</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '10px', color: '#10b981' }}>
              <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#10b981', boxShadow: '0 0 5px #10b981' }} />
              Online
            </div>
          </div>
          <button
            onClick={() => navigate('/')}
            title="Sign Out"
            style={{ width: '32px', height: '32px', borderRadius: '9px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#6b7280' }}
            onMouseOver={e => { e.currentTarget.style.background = 'rgba(239,68,68,0.12)'; e.currentTarget.style.color = '#f87171'; e.currentTarget.style.borderColor = 'rgba(239,68,68,0.2)'; }}
            onMouseOut={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.color = '#6b7280'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; }}
          >
            <LogOut size={14} />
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
