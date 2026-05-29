import React, { useState } from 'react';
import { useDashboard } from '../context/DashboardContext';
import { 
  Bell, 
  Sun, 
  Moon, 
  Search, 
  ChevronRight,
  User,
  Check,
  X,
  MessageSquare
} from 'lucide-react';

export const Navbar = () => {
  const { 
    currentTab, 
    notifications, 
    markNotificationsAsRead, 
    clearNotification, 
    theme, 
    toggleTheme 
  } = useDashboard();

  const [showNotifDropdown, setShowNotifDropdown] = useState(false);

  // 取得當前標籤的中文標題
  const getTabTitle = () => {
    switch (currentTab) {
      case 'overview': return '數據總覽';
      case 'orders': return '訂單管理';
      case 'shipments': return '出貨管理';
      case 'analytics': return '營收統計';
      default: return '控制台';
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header style={styles.navbar}>
      {/* 左側：麵包屑與標題 */}
      <div style={styles.breadcrumbContainer}>
        <div style={styles.breadcrumbs}>
          <span style={styles.bcItem}>首頁</span>
          <ChevronRight size={14} color="var(--text-muted)" />
          <span style={styles.bcItemActive}>{getTabTitle()}</span>
        </div>
        <h1 style={styles.pageTitle}>{getTabTitle()}</h1>
      </div>

      {/* 右側：搜尋、主題、通知、個人資訊 */}
      <div style={styles.actionContainer}>
        {/* 搜尋框模擬 */}
        <div style={styles.searchWrapper}>
          <Search size={16} color="var(--text-muted)" style={styles.searchIcon} />
          <input 
            type="text" 
            placeholder="搜尋訂單、顧客或追蹤碼..." 
            style={styles.searchInput}
          />
        </div>

        {/* 亮色/暗色主題切換 */}
        <button onClick={toggleTheme} style={styles.iconButton} title="切換色彩主題">
          {theme === 'dark' ? (
            <Sun size={18} color="var(--text-primary)" />
          ) : (
            <Moon size={18} color="var(--text-primary)" />
          )}
        </button>

        {/* 通知中心 */}
        <div style={styles.notifWrapper}>
          <button 
            onClick={() => setShowNotifDropdown(!showNotifDropdown)} 
            style={styles.iconButton}
            title="系統通知中心"
          >
            <Bell size={18} color="var(--text-primary)" />
            {unreadCount > 0 && (
              <span style={styles.badgeCount}>{unreadCount}</span>
            )}
          </button>

          {/* 通知下拉選單卡片 */}
          {showNotifDropdown && (
            <div style={styles.dropdownCard} className="animate-slide-up">
              <div style={styles.dropdownHeader}>
                <span style={styles.dropdownTitle}>系統通知 ({unreadCount} 未讀)</span>
                {unreadCount > 0 && (
                  <button onClick={markNotificationsAsRead} style={styles.markReadBtn}>
                    <Check size={14} />
                    <span>全部已讀</span>
                  </button>
                )}
              </div>

              <div style={styles.dropdownList}>
                {notifications.length === 0 ? (
                  <div style={styles.emptyNotif}>
                    <MessageSquare size={24} color="var(--text-muted)" />
                    <span>目前沒有新的通知</span>
                  </div>
                ) : (
                  notifications.map((notif) => (
                    <div 
                      key={notif.id} 
                      style={{
                        ...styles.notifItem,
                        ...(notif.read ? {} : styles.notifItemUnread)
                      }}
                    >
                      <div style={styles.notifContentWrapper}>
                        <div style={styles.notifDotRow}>
                          {!notif.read && <span style={styles.unreadDot} />}
                          <span style={styles.notifItemTitle}>{notif.title}</span>
                        </div>
                        <p style={styles.notifMessage}>{notif.message}</p>
                        <span style={styles.notifTime}>{notif.time}</span>
                      </div>
                      <button 
                        onClick={() => clearNotification(notif.id)} 
                        style={styles.deleteNotifBtn}
                        title="清除此通知"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* 管理員頭像與快速資訊 */}
        <div style={styles.userProfile}>
          <div style={styles.userText}>
            <span style={styles.userName}>林雅筑</span>
            <span style={styles.userDept}>營運經理</span>
          </div>
          <div style={styles.profileCircle}>
            <User size={16} color="var(--primary)" />
          </div>
        </div>
      </div>
    </header>
  );
};

const styles = {
  navbar: {
    height: 'var(--navbar-height)',
    background: 'var(--bg-secondary)',
    borderBottom: '1px solid var(--border-color)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 24px',
    zIndex: 90,
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)',
  },
  breadcrumbContainer: {
    display: 'flex',
    flexDirection: 'column',
  },
  breadcrumbs: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '0.75rem',
    color: 'var(--text-secondary)',
    marginBottom: '2px',
  },
  bcItem: {
    fontWeight: '500',
    color: 'var(--text-muted)',
  },
  bcItemActive: {
    fontWeight: '600',
    color: 'var(--primary)',
  },
  pageTitle: {
    fontSize: '1.25rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
    margin: 0,
    letterSpacing: '-0.02em',
  },
  actionContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  searchWrapper: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    '@media (max-width: 768px)': {
      display: 'none',
    }
  },
  searchIcon: {
    position: 'absolute',
    left: '12px',
    pointerEvents: 'none',
  },
  searchInput: {
    background: 'var(--input-bg)',
    border: '1px solid var(--border-color)',
    borderRadius: '20px',
    padding: '8px 16px 8px 36px',
    color: 'var(--text-primary)',
    fontSize: '0.85rem',
    width: '240px',
    outline: 'none',
    transition: 'all 0.25s ease',
    ':focus': {
      width: '300px',
      borderColor: 'var(--primary)',
    }
  },
  iconButton: {
    background: 'var(--input-bg)',
    border: '1px solid var(--border-color)',
    width: '38px',
    height: '38px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    position: 'relative',
    transition: 'all 0.2s ease',
    ':hover': {
      background: 'var(--border-color)',
      transform: 'scale(1.05)',
    }
  },
  badgeCount: {
    position: 'absolute',
    top: '-2px',
    right: '-2px',
    backgroundColor: 'var(--danger)',
    color: '#ffffff',
    fontSize: '0.65rem',
    fontWeight: '700',
    borderRadius: '10px',
    minWidth: '16px',
    height: '16px',
    padding: '0 4px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 0 8px var(--danger)',
  },
  notifWrapper: {
    position: 'relative',
  },
  dropdownCard: {
    position: 'absolute',
    top: '48px',
    right: '0',
    width: '360px',
    maxHeight: '480px',
    background: 'var(--bg-secondary)',
    border: '1px solid var(--border-color)',
    borderRadius: '12px',
    boxShadow: 'var(--shadow-lg)',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    zIndex: 999,
  },
  dropdownHeader: {
    padding: '14px 16px',
    borderBottom: '1px solid var(--border-color)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    background: 'rgba(0, 0, 0, 0.1)',
  },
  dropdownTitle: {
    fontSize: '0.85rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
  },
  markReadBtn: {
    background: 'none',
    border: 'none',
    color: 'var(--primary)',
    fontSize: '0.75rem',
    fontWeight: '600',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    ':hover': {
      textDecoration: 'underline',
    }
  },
  dropdownList: {
    overflowY: 'auto',
    maxHeight: '400px',
  },
  emptyNotif: {
    padding: '40px 16px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '12px',
    color: 'var(--text-secondary)',
    fontSize: '0.82rem',
  },
  notifItem: {
    padding: '14px 16px',
    borderBottom: '1px solid var(--border-color)',
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: '12px',
    transition: 'background-color 0.2s ease',
    position: 'relative',
    ':hover': {
      background: 'rgba(255, 255, 255, 0.02)',
    }
  },
  notifItemUnread: {
    background: 'var(--primary-glow)',
  },
  unreadDot: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    backgroundColor: 'var(--primary)',
    display: 'inline-block',
    boxShadow: '0 0 6px var(--primary)',
  },
  notifDotRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  notifContentWrapper: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    flexGrow: 1,
  },
  notifItemTitle: {
    fontSize: '0.82rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
  },
  notifMessage: {
    fontSize: '0.78rem',
    color: 'var(--text-secondary)',
    lineHeight: '1.4',
  },
  notifTime: {
    fontSize: '0.7rem',
    color: 'var(--text-muted)',
    marginTop: '2px',
  },
  deleteNotifBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: '4px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '4px',
    color: 'var(--text-muted)',
    ':hover': {
      background: 'rgba(255, 255, 255, 0.05)',
      color: 'var(--danger)',
    }
  },
  userProfile: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    borderLeft: '1px solid var(--border-color)',
    paddingLeft: '16px',
  },
  userText: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    '@media (max-width: 768px)': {
      display: 'none',
    }
  },
  userName: {
    fontSize: '0.82rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
  },
  userDept: {
    fontSize: '0.7rem',
    color: 'var(--text-muted)',
    fontWeight: '500',
  },
  profileCircle: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    background: 'var(--primary-glow)',
    border: '1px dashed var(--primary)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  }
};
