import React, { useState } from 'react';
import { useDashboard } from '../context/DashboardContext';
import { OrderModal } from '../components/OrderModal';
import { 
  Search, 
  Filter, 
  ChevronDown, 
  Calendar, 
  RefreshCw, 
  FileSpreadsheet,
  AlertCircle
} from 'lucide-react';

export const Orders = () => {
  const { orders, addToast } = useDashboard();
  const [searchTerm, setSearchTerm] = useState('');
  const [payFilter, setPayFilter] = useState('all');
  const [shipFilter, setShipFilter] = useState('all');
  const [selectedOrderId, setSelectedOrderId] = useState(null);

  // 1. 執行搜尋與多重交叉篩選
  const filteredOrders = orders.filter((order) => {
    // 關鍵字搜尋 (訂單號、姓名、電話)
    const matchSearch = 
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.phone.includes(searchTerm);

    // 金流篩選
    const matchPayment = payFilter === 'all' || order.paymentStatus === payFilter;

    // 物流篩選
    const matchShipment = shipFilter === 'all' || order.shipmentStatus === shipFilter;

    return matchSearch && matchPayment && matchShipment;
  });

  // 重設篩選器
  const handleResetFilters = () => {
    setSearchTerm('');
    setPayFilter('all');
    setShipFilter('all');
    addToast('已重設篩選條件', 'info');
  };

  // 匯出 CSV 模擬
  const handleExportCSV = () => {
    addToast(`成功導出 ${filteredOrders.length} 筆訂單資料至 Neptune_Orders.csv`, 'success');
  };

  return (
    <div className="animate-fade-in" style={styles.container}>
      
      {/* 搜尋與進階篩選區 */}
      <div className="glass-card" style={styles.filterCard}>
        <div style={styles.searchRow}>
          
          {/* 搜尋輸入框 */}
          <div style={styles.searchWrapper}>
            <Search size={18} color="var(--text-muted)" style={styles.searchIcon} />
            <input 
              type="text" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="搜尋訂單編號、買家姓名、電話號碼..." 
              style={styles.searchInput}
            />
          </div>

          {/* 右側操作按鈕 */}
          <div style={styles.actionGroup}>
            <button onClick={handleExportCSV} style={styles.exportBtn} title="匯出篩選後的訂單數據">
              <FileSpreadsheet size={16} />
              <span>導出 CSV</span>
            </button>
            <button onClick={handleResetFilters} style={styles.resetBtn} title="重設所有篩選項目">
              <RefreshCw size={14} />
              <span>重設篩選</span>
            </button>
          </div>
        </div>

        {/* 狀態快捷篩選選單 */}
        <div style={styles.selectRow}>
          <div style={styles.filterGroup}>
            <label style={styles.filterLabel}>金流核帳狀態</label>
            <select 
              value={payFilter} 
              onChange={(e) => setPayFilter(e.target.value)} 
              style={styles.select}
            >
              <option value="all">全部付款狀態</option>
              <option value="paid">已付款 (Paid)</option>
              <option value="unpaid">未付款 (Unpaid)</option>
              <option value="refunded">已退款 (Refunded)</option>
            </select>
          </div>

          <div style={styles.filterGroup}>
            <label style={styles.filterLabel}>物流出貨狀態</label>
            <select 
              value={shipFilter} 
              onChange={(e) => setShipFilter(e.target.value)} 
              style={styles.select}
            >
              <option value="all">全部物流狀態</option>
              <option value="pending">待出貨 (Pending)</option>
              <option value="processing">配貨中 (Processing)</option>
              <option value="shipped">運送中 (Shipped)</option>
              <option value="delivered">已送達 (Delivered)</option>
              <option value="cancelled">已取消 (Cancelled)</option>
            </select>
          </div>

          <div style={styles.resultCountText}>
            共篩選出 <strong style={{ color: 'var(--primary)', fontFamily: 'var(--font-mono)' }}>{filteredOrders.length}</strong> / {orders.length} 筆訂單
          </div>
        </div>
      </div>

      {/* 訂單明細列表 Table */}
      <div className="glass-card" style={styles.tableCard}>
        <div className="table-container" style={{ border: 'none' }}>
          {filteredOrders.length === 0 ? (
            <div style={styles.emptyContainer}>
              <AlertCircle size={42} color="var(--text-muted)" />
              <h3 style={styles.emptyTitle}>無匹配的訂單資料</h3>
              <p style={styles.emptyDesc}>請調整搜尋關鍵字或清除篩選條件後重試。</p>
              <button onClick={handleResetFilters} className="btn-primary" style={{ marginTop: '12px' }}>
                重設篩選
              </button>
            </div>
          ) : (
            <table className="custom-table">
              <thead>
                <tr>
                  <th>訂單號</th>
                  <th>下單時間</th>
                  <th>買家資訊</th>
                  <th>購買商品</th>
                  <th>金額</th>
                  <th>付款狀態</th>
                  <th>出貨狀態</th>
                  <th>操作</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => (
                  <tr key={order.id} style={{ cursor: 'pointer' }} onClick={() => setSelectedOrderId(order.id)}>
                    <td style={{ fontFamily: 'var(--font-mono)', fontWeight: '700', fontSize: '0.85rem' }}>{order.id}</td>
                    <td style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      {new Date(order.createdAt).toLocaleDateString('zh-TW')} <br />
                      {new Date(order.createdAt).toLocaleTimeString('zh-TW', { hour12: false, hour: '2-digit', minute: '2-digit' })}
                    </td>
                    <td>
                      <div style={styles.buyerCell}>
                        <span style={styles.buyerName}>{order.customer.name}</span>
                        <span style={styles.buyerPhone}>{order.customer.phone}</span>
                      </div>
                    </td>
                    <td>
                      <div style={styles.productCell}>
                        <span style={styles.prodName}>{order.items[0].name}</span>
                        {order.items.length > 1 && (
                          <span style={styles.moreCount}>+{order.items.length - 1} 件商品</span>
                        )}
                      </div>
                    </td>
                    <td style={{ fontWeight: '700', color: 'var(--text-primary)' }}>
                      NT$ {order.totalAmount.toLocaleString()}
                    </td>
                    <td>
                      {order.paymentStatus === 'paid' ? (
                        <span className="badge badge-success">已付款</span>
                      ) : order.paymentStatus === 'refunded' ? (
                        <span className="badge badge-danger">已退款</span>
                      ) : (
                        <span className="badge badge-warning">未付款</span>
                      )}
                    </td>
                    <td>
                      {order.shipmentStatus === 'pending' ? (
                        <span className="badge badge-warning">待出貨</span>
                      ) : order.shipmentStatus === 'processing' ? (
                        <span className="badge badge-primary">配貨中</span>
                      ) : order.shipmentStatus === 'shipped' ? (
                        <span className="badge badge-info">運送中</span>
                      ) : order.shipmentStatus === 'delivered' ? (
                        <span className="badge badge-success">已送達</span>
                      ) : (
                        <span className="badge badge-secondary">已取消</span>
                      )}
                    </td>
                    <td>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedOrderId(order.id);
                        }} 
                        className="btn-secondary" 
                        style={styles.actionBtn}
                      >
                        中控編輯
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* 詳情與控制 Modal */}
      {selectedOrderId && (
        <OrderModal 
          orderId={selectedOrderId} 
          onClose={() => setSelectedOrderId(null)} 
        />
      )}
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  filterCard: {
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  searchRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '16px',
    flexWrap: 'wrap',
  },
  searchWrapper: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    flexGrow: 1,
    minWidth: '280px',
  },
  searchIcon: {
    position: 'absolute',
    left: '14px',
    pointerEvents: 'none',
  },
  searchInput: {
    width: '100%',
    background: 'var(--input-bg)',
    border: '1px solid var(--border-color)',
    borderRadius: '8px',
    padding: '10px 16px 10px 42px',
    color: 'var(--text-primary)',
    fontSize: '0.88rem',
    outline: 'none',
    transition: 'all 0.2s ease',
    ':focus': {
      borderColor: 'var(--primary)',
    }
  },
  actionGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  exportBtn: {
    background: 'none',
    border: '1px solid var(--border-color)',
    color: 'var(--text-primary)',
    padding: '10px 16px',
    borderRadius: '8px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '0.85rem',
    fontWeight: '600',
    transition: 'all 0.2s ease',
    ':hover': {
      backgroundColor: 'rgba(255,255,255,0.03)',
      borderColor: 'var(--text-secondary)',
    }
  },
  resetBtn: {
    background: 'none',
    border: '1px solid var(--border-color)',
    color: 'var(--text-secondary)',
    padding: '10px 16px',
    borderRadius: '8px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '0.85rem',
    fontWeight: '600',
    transition: 'all 0.2s ease',
    ':hover': {
      backgroundColor: 'rgba(255,255,255,0.03)',
      color: 'var(--text-primary)',
    }
  },
  selectRow: {
    display: 'flex',
    alignItems: 'flex-end',
    gap: '20px',
    flexWrap: 'wrap',
    borderTop: '1px solid var(--border-color)',
    paddingTop: '16px',
  },
  filterGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  filterLabel: {
    fontSize: '0.72rem',
    fontWeight: '700',
    color: 'var(--text-secondary)',
    letterSpacing: '0.05em',
  },
  select: {
    background: 'var(--input-bg)',
    border: '1px solid var(--border-color)',
    borderRadius: '8px',
    padding: '8px 12px',
    color: 'var(--text-primary)',
    fontSize: '0.82rem',
    outline: 'none',
    cursor: 'pointer',
    minWidth: '150px',
  },
  resultCountText: {
    fontSize: '0.82rem',
    color: 'var(--text-secondary)',
    marginLeft: 'auto',
    alignSelf: 'center',
  },
  tableCard: {
    padding: '16px',
  },
  buyerCell: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  buyerName: {
    fontSize: '0.85rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
  },
  buyerPhone: {
    fontSize: '0.72rem',
    color: 'var(--text-muted)',
    fontFamily: 'var(--font-mono)',
  },
  productCell: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  prodName: {
    fontSize: '0.82rem',
    fontWeight: '600',
    color: 'var(--text-primary)',
    maxWidth: '180px',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  moreCount: {
    fontSize: '0.7rem',
    color: 'var(--primary)',
    fontWeight: '600',
  },
  actionBtn: {
    padding: '6px 12px',
    borderRadius: '6px',
    fontSize: '0.78rem',
    fontWeight: '600',
  },
  emptyContainer: {
    padding: '60px 20px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '12px',
    textAlign: 'center',
  },
  emptyTitle: {
    fontSize: '1rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
  },
  emptyDesc: {
    fontSize: '0.8rem',
    color: 'var(--text-secondary)',
    maxWidth: '300px',
  }
};
