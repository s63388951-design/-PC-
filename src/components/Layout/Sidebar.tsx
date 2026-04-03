import { NavLink } from "react-router";
import { Home, FileText, Settings } from "lucide-react";

interface MenuItem {
  path: string;
  label: string;
  icon: React.ReactNode;
}

const menuItems: MenuItem[] = [
  {
    path: "/admin/decoration/applications",
    label: "装修申请",
    icon: <FileText className="w-5 h-5" />,
  },
];

export function Sidebar() {
  return (
    <aside style={{ width: '256px', backgroundColor: '#1A1A1A', color: 'white', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Logo */}
      <div style={{ height: '64px', display: 'flex', alignItems: 'center', padding: '0 24px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        <Home className="w-6 h-6 mr-3" style={{ width: '24px', height: '24px' }} />
        <span style={{ fontSize: '18px', fontWeight: 600 }}>物业管理系统</span>
      </div>

      {/* Menu */}
      <nav style={{ flex: 1, padding: '16px 0' }}>
        <div style={{ padding: '0 24px', marginBottom: '8px', fontSize: '12px', color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          装修管理
        </div>
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center px-6 py-3 mx-2 rounded-lg transition-colors ${
                isActive
                  ? "bg-white/10 text-white"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              }`
            }
            style={{ display: 'flex', alignItems: 'center', padding: '12px 24px', margin: '0 8px', borderRadius: '8px', transition: 'all 0.2s' }}
          >
            <span className="mr-3">{item.icon}</span>
            <span className="text-sm">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div style={{ padding: '16px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        <button className="flex items-center text-gray-400 hover:text-white transition-colors" style={{ display: 'flex', alignItems: 'center' }}>
          <Settings className="w-5 h-5 mr-3" />
          <span className="text-sm">系统设置</span>
        </button>
      </div>
    </aside>
  );
}
