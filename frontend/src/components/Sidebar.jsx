import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  MessageSquare,
  BarChart3,
  Settings,
  LogOut,
  BrainCircuit,
  ChevronRight
} from 'lucide-react';

const Sidebar = () => {
  const navigate = useNavigate();

  const menuItems = [
    {
      icon: <LayoutDashboard size={18} />,
      label: 'Dashboard',
      path: '/dashboard',
      end: true
    },
    {
      icon: <MessageSquare size={18} />,
      label: 'Chatbot',
      path: '/dashboard/chat',
      badge: 'Live'
    },
    {
      icon: <BarChart3 size={18} />,
      label: 'Analytics',
      path: '/dashboard/analytics'
    },
    {
      icon: <Settings size={18} />,
      label: 'Settings',
      path: '/dashboard/settings'
    }
  ];

  return (
    <aside className="w-64 h-screen flex flex-col fixed left-0 top-0 z-50 border-r border-white/[0.06]"
      style={{ background: 'linear-gradient(180deg, rgba(5,5,7,0.98) 0%, rgba(8,5,15,0.98) 100%)' }}>

      {/* Logo */}
      <div className="px-6 py-6 flex items-center gap-3 border-b border-white/[0.06]">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-700 flex items-center justify-center shadow-lg shadow-violet-500/30">
          <BrainCircuit className="text-white" size={20} />
        </div>
        <div>
          <span className="font-black text-lg tracking-tight">
            <span className="gradient-text">XAI</span> Support
          </span>
          <div className="text-[10px] text-gray-600 font-medium">AI Student Assistant</div>
        </div>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto scrollbar-hide">
        <div className="text-[10px] font-semibold text-gray-600 uppercase tracking-widest px-4 mb-3">Navigation</div>

        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.end}
            className={({ isActive }) =>
              `group flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 relative ${isActive
                ? 'sidebar-active text-violet-300 font-semibold'
                : 'text-gray-500 hover:bg-white/[0.04] hover:text-gray-200'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span className={`transition-all duration-200 ${isActive ? 'text-violet-400' : 'group-hover:text-gray-300'}`}>
                  {item.icon}
                </span>
                <span className="font-medium text-sm flex-1">{item.label}</span>
                {item.badge && (
                  <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-violet-500/20 text-violet-300 border border-violet-500/30">
                    {item.badge}
                  </span>
                )}
                {isActive && (
                  <ChevronRight size={14} className="text-violet-400 opacity-60" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* User Section */}
      <div className="p-4 border-t border-white/[0.06] space-y-3">
        {/* User card */}
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl glass hover:bg-white/[0.04] transition-all cursor-pointer group">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-600 to-indigo-700 flex items-center justify-center text-white font-bold text-sm shadow-lg flex-shrink-0">
            JD
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-gray-200 truncate">John Doe</p>
            <p className="text-[10px] text-gray-500 truncate flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" />
              Student
            </p>
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={() => navigate('/')}
          className="w-full flex items-center gap-3 px-4 py-3 text-gray-500 hover:bg-red-500/10 hover:text-red-400 rounded-xl transition-all duration-200 group text-sm"
        >
          <LogOut size={17} className="group-hover:scale-110 transition-transform" />
          <span className="font-medium">Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
