import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Truck, 
  BarChart3, 
  PlusCircle, 
  Radio, 
  Server,
  Grid
} from 'lucide-react';

export const Sidebar = () => {
  const { currentTab, setCurrentTab, createMockOrder } = useDashboard();

  const menuItems = [
    { id: 'overview', name: '數據總覽', icon: LayoutDashboard },
    { id: 'orders', name: '訂單管理', icon: ShoppingBag },
    { id: 'shipments', name: '出貨管理', icon: Truck },
    { id: 'analytics', name: '營收統計', icon: BarChart3 }
  ];

  // 隨機買家名字與金額
  const handleSimulateOrder = () => {
    const names = ["周星馳", "張學友", "劉德華", "梁朝偉", "郭富城", "王菲", "舒淇", "張曼玉"];
    const randomName = names[Math.floor(Math.random() * names.length)];
    const randomPrice = Math.floor(12 + Math.random() * 88) * 100; // $1200 - $9900
    createMockOrder(randomName, randomPrice);
  };

  return (
    <aside style={styles.sidebar}>
      {/* 頂部 Logo */}
      <div style={styles.logoContainer}>
        <div style={styles.logoCircle}>
          <Grid size={20} color="#ffffff" />
        </div>
        <div style={styles.logoTextContainer}>
          <span style={styles.logoMain}>NEPTUNE</span>
          <span style={styles.logoSub}>涅普頓電商中控</span>
        </div>
      </div>

      {/* 導覽選單 */}
      <nav style={styles.nav}>
        <div style={styles.menuLabel}>主要功能</div>
        <ul style={styles.menuList}>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            
            return (
              <li key={item.id}>
                <button
                  onClick={() => setCurrentTab(item.id)}
                  style={{
                    ...styles.navButton,
                    ...(isActive ? styles.navButtonActive : {})
                  }}
                  className="nav-btn-hover"
                >
                  {/* 發光側條 */}
                  {isActive && <div style={styles.activeIndicator} />}
                  <Icon size={18} color={isActive ? 'var(--primary)' : 'var(--text-secondary)'} />
                  <span style={isActive ? styles.btnTextActive : styles.btnText}>{item.name}</span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* 快速模擬操作區 */}
        <div style={styles.simulatorSection}>
          <div style={styles.menuLabel}>系統模擬工具</div>
          <button 
            onClick={handleSimulateOrder}
            style={styles.simulateBtn}
            title="點擊模擬一位顧客在前端下單"
          >
            <PlusCircle size={16} />
            <span>模擬買家下單</span>
          </button>
        </div>
      </nav>

      {/* 底部管理員與系統狀態 */}
      <div style={styles.footer}>
        <div style={styles.adminCard}>
          <img 
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80" 
            alt="Admin Avatar" 
            style={styles.avatar} 
          />
          <div style={styles.adminInfo}>
            <span style={styles.adminName}>Admin 內政主管</span>
            <span style={styles.adminRole}>超級管理員</span>
          </div>
        </div>
        
        <div style={styles.statusRow}>
          <div style={styles.statusPulseContainer}>
            <span style={styles.statusPulse} />
            <span style={styles.statusDot} />
          </div>
          <span style={styles.statusText}>Console 服務正常 (Online)</span>
        </div>
      </div>
    </aside>
  );
};

// 用 CSS-in-JS 與 Vanilla CSS 搭配，保證在沒有 Tailwind 的環境下精準呈現高級視覺效果
const styles = {
  sidebar: {
    width: 'var(--sidebar-width)',
    height: '100vh',
    background: 'var(--bg-secondary)',
    borderRight: '1px solid var(--border-color)',
    display: 'flex',
    flexDirection: 'column',
    flexShrink: 0,
    zIndex: 100,
    boxShadow: '4px 0 24px rgba(0, 0, 0, 0.15)',
    '@media (max-width: 1024px)': {
      width: '100%',
      height: 'auto',
      borderRight: 'none',
      borderBottom: '1px solid var(--border-color)',
    }
  },
  logoContainer: {
    height: 'var(--navbar-height)',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '0 24px',
    borderBottom: '1px solid var(--border-color)',
  },
  logoCircle: {
    width: '36px',
    height: '36px',
    borderRadius: '10px',
    background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 12px rgba(99, 102, 241, 0.4)',
  },
  logoTextContainer: {
    display: 'flex',
    flexDirection: 'column',
  },
  logoMain: {
    fontFamily: 'var(--font-mono)',
    fontSize: '1.15rem',
    fontWeight: '800',
    letterSpacing: '0.12em',
    color: '#ffffff',
    background: 'linear-gradient(135deg, #ffffff 0%, rgba(255, 255, 255, 0.7) 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  logoSub: {
    fontSize: '0.7rem',
    fontWeight: '600',
    color: 'var(--text-secondary)',
    letterSpacing: '0.05em',
    marginTop: '-2px',
  },
  nav: {
    flexGrow: 1,
    padding: '24px 16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  menuLabel: {
    fontSize: '0.72rem',
    fontWeight: '700',
    color: 'var(--text-muted)',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    paddingLeft: '12px',
    marginBottom: '8px',
  },
  menuList: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  navButton: {
    width: '100%',
    background: 'none',
    border: 'none',
    padding: '12px 16px',
    borderRadius: '10px',
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    cursor: 'pointer',
    position: 'relative',
    textAlign: 'left',
    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
  },
  navButtonActive: {
    background: 'var(--primary-glow)',
  },
  activeIndicator: {
    position: 'absolute',
    left: '0',
    top: '25%',
    height: '50%',
    width: '4px',
    borderRadius: '0 4px 4px 0',
    backgroundColor: 'var(--primary)',
    boxShadow: '0 0 10px var(--primary)',
  },
  btnText: {
    fontSize: '0.88rem',
    fontWeight: '500',
    color: 'var(--text-secondary)',
    transition: 'color 0.2s ease',
  },
  btnTextActive: {
    fontSize: '0.88rem',
    fontWeight: '600',
    color: 'var(--text-primary)',
  },
  simulatorSection: {
    marginTop: 'auto',
    borderTop: '1px solid var(--border-color)',
    paddingTop: '20px',
  },
  simulateBtn: {
    width: '100%',
    background: 'linear-gradient(135deg, rgba(6, 182, 212, 0.1) 0%, rgba(99, 102, 241, 0.1) 100%)',
    border: '1px dashed var(--secondary)',
    color: 'var(--secondary)',
    padding: '10px 16px',
    borderRadius: '8px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    fontWeight: '600',
    fontSize: '0.82rem',
    boxShadow: '0 4px 10px rgba(6, 182, 212, 0.05)',
    transition: 'all 0.2s ease',
  },
  footer: {
    padding: '16px',
    borderTop: '1px solid var(--border-color)',
    background: 'rgba(0, 0, 0, 0.1)',
  },
  adminCard: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '10px 8px',
    borderRadius: '8px',
    marginBottom: '12px',
  },
  avatar: {
    width: '38px',
    height: '38px',
    borderRadius: '50%',
    objectFit: 'cover',
    border: '2px solid var(--border-color)',
  },
  adminInfo: {
    display: 'flex',
    flexDirection: 'column',
  },
  adminName: {
    fontSize: '0.82rem',
    fontWeight: '600',
    color: 'var(--text-primary)',
  },
  adminRole: {
    fontSize: '0.7rem',
    color: 'var(--text-muted)',
    fontWeight: '500',
  },
  statusRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    paddingLeft: '8px',
  },
  statusPulseContainer: {
    position: 'relative',
    display: 'flex',
    width: '8px',
    height: '8px',
  },
  statusPulse: {
    position: 'absolute',
    display: 'inline-flex',
    height: '100%',
    width: '100%',
    borderRadius: '50%',
    backgroundColor: 'var(--success)',
    opacity: 0.75,
    animation: 'pulseGlow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
  },
  statusDot: {
    position: 'relative',
    display: 'inline-flex',
    borderRadius: '50%',
    height: '8px',
    width: '8px',
    backgroundColor: 'var(--success)',
  },
  statusText: {
    fontSize: '0.72rem',
    color: 'var(--success)',
    fontWeight: '600',
  }
};
