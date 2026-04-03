import { Sidebar } from "./Sidebar";
import { Header } from "./Header";

interface LayoutProps {
  children: React.ReactNode;
  title: string;
  breadcrumbs?: { label: string; path?: string }[];
}

export function Layout({ children, title, breadcrumbs }: LayoutProps) {
  return (
    <div style={{ 
      display: 'flex', 
      minHeight: '100vh', 
      backgroundColor: '#F5F6F8', 
      minWidth: '1280px',
      width: '100%'
    }}>
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div style={{ 
        flex: '1 1 auto', 
        display: 'flex', 
        flexDirection: 'column', 
        minWidth: '1024px',
        width: 'calc(100% - 256px)'
      }}>
        {/* Header */}
        <Header title={title} breadcrumbs={breadcrumbs} />

        {/* Page Content */}
        <main style={{ flex: 1, padding: '24px', overflow: 'auto', minWidth: '1024px' }}>
          <div style={{ minWidth: '900px', width: '100%' }}>
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
