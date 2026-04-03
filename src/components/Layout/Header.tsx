import { Bell, ChevronDown, User } from "lucide-react";

interface HeaderProps {
  title: string;
  breadcrumbs?: { label: string; path?: string }[];
}

export function Header({ title, breadcrumbs }: HeaderProps) {
  return (
    <header style={{ 
      height: '64px', 
      backgroundColor: 'white', 
      borderBottom: '1px solid #E5E7EB',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 24px',
      minWidth: '1024px'
    }}>
      {/* Left: Title & Breadcrumbs */}
      <div>
        <h1 style={{ fontSize: '20px', fontWeight: 600, color: '#1A1A1A' }}>{title}</h1>
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav style={{ display: 'flex', alignItems: 'center', fontSize: '14px', color: '#6B7280', marginTop: '2px' }}>
            {breadcrumbs.map((crumb, index) => (
              <span key={index} style={{ display: 'flex', alignItems: 'center' }}>
                {index > 0 && <span style={{ margin: '0 8px' }}>/</span>}
                {crumb.path ? (
                  <a href={crumb.path} style={{ color: '#6B7280', textDecoration: 'none' }}>
                    {crumb.label}
                  </a>
                ) : (
                  <span style={{ color: '#1A1A1A' }}>{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
      </div>

      {/* Right: Actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        {/* Notifications */}
        <button style={{ position: 'relative', padding: '8px', color: '#6B7280' }}>
          <Bell style={{ width: '20px', height: '20px' }} />
          <span style={{ position: 'absolute', top: '4px', right: '4px', width: '8px', height: '8px', backgroundColor: '#EF4444', borderRadius: '50%' }}></span>
        </button>

        {/* User */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', paddingLeft: '16px', borderLeft: '1px solid #E5E7EB' }}>
          <div style={{ width: '32px', height: '32px', backgroundColor: '#E5E7EB', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <User style={{ width: '16px', height: '16px', color: '#6B7280' }} />
          </div>
          <div>
            <p style={{ fontSize: '14px', fontWeight: 500, color: '#1A1A1A' }}>管理员</p>
            <p style={{ fontSize: '12px', color: '#6B7280' }}>admin@property.com</p>
          </div>
          <ChevronDown style={{ width: '16px', height: '16px', color: '#9CA3AF' }} />
        </div>
      </div>
    </header>
  );
}
