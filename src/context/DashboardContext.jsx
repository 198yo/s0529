import React, { createContext, useContext, useState, useEffect } from 'react';

const DashboardContext = createContext();

// 1. 初始化 15 筆高擬真繁體中文電商訂單
const INITIAL_ORDERS = [
  {
    id: "ORD-2026-5001",
    customer: {
      name: "林俊傑",
      email: "jj.lin@example.com",
      phone: "0912-345-678",
      address: "台北市信義區信義路五段7號 (台北101大樓)"
    },
    items: [
      { id: "P001", name: "Neptune X1 降噪藍牙耳機", category: "消費電子", price: 4200, quantity: 1, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&q=80" },
      { id: "P004", name: "極簡鋁合金耳機支架", category: "數碼配件", price: 800, quantity: 1, image: "https://images.unsplash.com/photo-1608156639585-b3a032ef9689?w=100&q=80" }
    ],
    totalAmount: 5000,
    paymentStatus: "paid",
    shipmentStatus: "delivered",
    trackingNumber: "TC982736451",
    carrier: "黑貓宅急便",
    createdAt: "2026-05-20T10:15:00Z"
  },
  {
    id: "ORD-2026-5002",
    customer: {
      name: "張惠妹",
      email: "amei.chang@example.com",
      phone: "0921-987-654",
      address: "台東縣台東市新生路135號"
    },
    items: [
      { id: "P002", name: "AeroPro 輕量人體工學滑鼠", category: "電腦周邊", price: 2850, quantity: 2, image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=100&q=80" }
    ],
    totalAmount: 5700,
    paymentStatus: "paid",
    shipmentStatus: "shipped",
    trackingNumber: "SF1084729482",
    carrier: "順豐速運",
    createdAt: "2026-05-22T14:30:00Z"
  },
  {
    id: "ORD-2026-5003",
    customer: {
      name: "周杰倫",
      email: "jay.chou@example.com",
      phone: "0933-111-222",
      address: "新北市板橋區縣民大道二段7號"
    },
    items: [
      { id: "P003", name: "NovaGloss RGB 機械鍵盤 (茶軸)", category: "電腦周邊", price: 3900, quantity: 1, image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=100&q=80" }
    ],
    totalAmount: 3900,
    paymentStatus: "unpaid",
    shipmentStatus: "pending",
    trackingNumber: "",
    carrier: "",
    createdAt: "2026-05-28T09:05:00Z"
  },
  {
    id: "ORD-2026-5004",
    customer: {
      name: "蔡依林",
      email: "jolin.tsai@example.com",
      phone: "0988-777-666",
      address: "台北市大安區忠孝東路四段45號"
    },
    items: [
      { id: "P005", name: "UltraView 27吋 4K 專業螢幕", category: "消費電子", price: 12500, quantity: 1, image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=100&q=80" }
    ],
    totalAmount: 12500,
    paymentStatus: "paid",
    shipmentStatus: "processing",
    trackingNumber: "",
    carrier: "",
    createdAt: "2026-05-27T16:45:00Z"
  },
  {
    id: "ORD-2026-5005",
    customer: {
      name: "陳奕迅",
      email: "eason.chan@example.com",
      phone: "0955-444-333",
      address: "台中市西屯區台灣大道三段301號"
    },
    items: [
      { id: "P006", name: "CyberGlow 桌上炫彩氛圍燈", category: "家居生活", price: 1680, quantity: 3, image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=100&q=80" }
    ],
    totalAmount: 5040,
    paymentStatus: "paid",
    shipmentStatus: "delivered",
    trackingNumber: "TC882736450",
    carrier: "黑貓宅急便",
    createdAt: "2026-05-18T11:20:00Z"
  },
  {
    id: "ORD-2026-5006",
    customer: {
      name: "徐佳瑩",
      email: "lala.hsu@example.com",
      phone: "0966-222-111",
      address: "高雄市苓雅區五福一路67號"
    },
    items: [
      { id: "P007", name: "AeroShield 頂級滑鼠墊 (XL)", category: "數碼配件", price: 650, quantity: 2, image: "https://images.unsplash.com/photo-1616440347437-b1c73416efc2?w=100&q=80" }
    ],
    totalAmount: 1300,
    paymentStatus: "refunded",
    shipmentStatus: "cancelled",
    trackingNumber: "",
    carrier: "",
    createdAt: "2026-05-24T08:15:00Z"
  },
  {
    id: "ORD-2026-5007",
    customer: {
      name: "蕭敬騰",
      email: "jam.hsiao@example.com",
      phone: "0977-888-999",
      address: "台北市南港區八德路四段768號"
    },
    items: [
      { id: "P001", name: "Neptune X1 降噪藍牙耳機", category: "消費電子", price: 4200, quantity: 1, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&q=80" },
      { id: "P003", name: "NovaGloss RGB 機械鍵盤 (茶軸)", category: "電腦周邊", price: 3900, quantity: 1, image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=100&q=80" }
    ],
    totalAmount: 8100,
    paymentStatus: "paid",
    shipmentStatus: "pending",
    trackingNumber: "",
    carrier: "",
    createdAt: "2026-05-28T13:40:00Z"
  },
  {
    id: "ORD-2026-5008",
    customer: {
      name: "鄧紫棋",
      email: "gem.tang@example.com",
      phone: "0900-555-888",
      address: "台南市中西區西門路一段658號"
    },
    items: [
      { id: "P008", name: "Lumina 智慧語音檯燈", category: "家居生活", price: 2200, quantity: 1, image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=100&q=80" }
    ],
    totalAmount: 2200,
    paymentStatus: "paid",
    shipmentStatus: "shipped",
    trackingNumber: "SF8873648211",
    carrier: "順豐速運",
    createdAt: "2026-05-26T15:10:00Z"
  },
  {
    id: "ORD-2026-5009",
    customer: {
      name: "林宥嘉",
      email: "yoga.lin@example.com",
      phone: "0911-222-333",
      address: "桃園市中壢區高鐵北路一段6號"
    },
    items: [
      { id: "P004", name: "極簡鋁合金耳機支架", category: "數碼配件", price: 800, quantity: 1, image: "https://images.unsplash.com/photo-1608156639585-b3a032ef9689?w=100&q=80" }
    ],
    totalAmount: 800,
    paymentStatus: "unpaid",
    shipmentStatus: "pending",
    trackingNumber: "",
    carrier: "",
    createdAt: "2026-05-29T02:30:00Z"
  },
  {
    id: "ORD-2026-5010",
    customer: {
      name: "田馥甄",
      email: "hebe.tien@example.com",
      phone: "0922-333-444",
      address: "新竹市東區光復路二段101號"
    },
    items: [
      { id: "P005", name: "UltraView 27吋 4K 專業螢幕", category: "消費電子", price: 12500, quantity: 1, image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=100&q=80" },
      { id: "P007", name: "AeroShield 頂級滑鼠墊 (XL)", category: "數碼配件", price: 650, quantity: 1, image: "https://images.unsplash.com/photo-1616440347437-b1c73416efc2?w=100&q=80" }
    ],
    totalAmount: 13150,
    paymentStatus: "paid",
    shipmentStatus: "delivered",
    trackingNumber: "TC773829103",
    carrier: "黑貓宅急便",
    createdAt: "2026-05-15T09:00:00Z"
  },
  {
    id: "ORD-2026-5011",
    customer: {
      name: "韋禮安",
      email: "weibird@example.com",
      phone: "0933-444-555",
      address: "台北市中正區重慶南路一段122號"
    },
    items: [
      { id: "P002", name: "AeroPro 輕量人體工學滑鼠", category: "電腦周邊", price: 2850, quantity: 1, image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=100&q=80" }
    ],
    totalAmount: 2850,
    paymentStatus: "paid",
    shipmentStatus: "processing",
    trackingNumber: "",
    carrier: "",
    createdAt: "2026-05-27T10:10:00Z"
  },
  {
    id: "ORD-2026-5012",
    customer: {
      name: "楊丞琳",
      email: "rainie@example.com",
      phone: "0944-555-666",
      address: "台北市內湖區瑞光路399號"
    },
    items: [
      { id: "P006", name: "CyberGlow 桌上炫彩氛圍燈", category: "家居生活", price: 1680, quantity: 2, image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=100&q=80" }
    ],
    totalAmount: 3360,
    paymentStatus: "paid",
    shipmentStatus: "shipped",
    trackingNumber: "SF1983029482",
    carrier: "順豐速運",
    createdAt: "2026-05-25T17:25:00Z"
  },
  {
    id: "ORD-2026-5013",
    customer: {
      name: "李榮浩",
      email: "li.ronghao@example.com",
      phone: "0955-666-777",
      address: "北京市朝陽區幸福路8號"
    },
    items: [
      { id: "P003", name: "NovaGloss RGB 機械鍵盤 (茶軸)", category: "電腦周邊", price: 3900, quantity: 1, image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=100&q=80" }
    ],
    totalAmount: 3900,
    paymentStatus: "unpaid",
    shipmentStatus: "pending",
    trackingNumber: "",
    carrier: "",
    createdAt: "2026-05-29T06:12:00Z"
  },
  {
    id: "ORD-2026-5014",
    customer: {
      name: "張震嶽",
      email: "ayue@example.com",
      phone: "0966-777-888",
      address: "花蓮縣花蓮市國聯一路100號"
    },
    items: [
      { id: "P001", name: "Neptune X1 降噪藍牙耳機", category: "消費電子", price: 4200, quantity: 1, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&q=80" }
    ],
    totalAmount: 4200,
    paymentStatus: "paid",
    shipmentStatus: "delivered",
    trackingNumber: "TC663920194",
    carrier: "黑貓宅急便",
    createdAt: "2026-05-17T14:50:00Z"
  },
  {
    id: "ORD-2026-5015",
    customer: {
      name: "伍佰",
      email: "wubai@example.com",
      phone: "0977-111-333",
      address: "嘉義縣六腳鄉蒜頭村1號"
    },
    items: [
      { id: "P008", name: "Lumina 智慧語音檯燈", category: "家居生活", price: 2200, quantity: 2, image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=100&q=80" },
      { id: "P004", name: "極簡鋁合金耳機支架", category: "數碼配件", price: 800, quantity: 1, image: "https://images.unsplash.com/photo-1608156639585-b3a032ef9689?w=100&q=80" }
    ],
    totalAmount: 5200,
    paymentStatus: "paid",
    shipmentStatus: "processing",
    trackingNumber: "",
    carrier: "",
    createdAt: "2026-05-28T18:22:00Z"
  }
];

// 2. 初始化動態系統通知
const INITIAL_NOTIFICATIONS = [
  { id: 1, type: "order", title: "新訂單成立", message: "林宥嘉 已下單了一筆 800 元的訂單 (#ORD-2026-5009)", time: "剛剛", read: false },
  { id: 2, type: "shipment", title: "待處理出貨通知", message: "蔡依林 的訂單 (#ORD-2026-5004) 已付款，等待指派出貨", time: "1 小時前", read: false },
  { id: 3, type: "system", title: "安全登入警告", message: "管理員帳號 (admin@neptune.com) 成功從 IP: 192.168.1.10 登入", time: "2 小時前", read: true },
  { id: 4, type: "warning", title: "庫存不足警報", message: "商品 '極簡鋁合金耳機支架' 目前庫存僅剩 3 件，請及時補貨", time: "1 天前", read: true }
];

export const DashboardProvider = ({ children }) => {
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [toasts, setToasts] = useState([]);
  const [theme, setTheme] = useState("dark");
  const [currentTab, setCurrentTab] = useState("overview");

  // 3. 全域 Toast 提示訊息機制
  const addToast = (message, type = "success") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    
    // 4 秒後自動移除
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // 4. 初始化主題控制
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
    addToast("已成功切換介面主題風格", "info");
  };

  // 5. 變更付款狀態
  const updatePaymentStatus = (orderId, newStatus) => {
    setOrders((prevOrders) =>
      prevOrders.map((order) => {
        if (order.id === orderId) {
          const oldStatus = order.paymentStatus;
          if (oldStatus === newStatus) return order;
          
          let statusText = "";
          if (newStatus === "paid") statusText = "已付款";
          else if (newStatus === "unpaid") statusText = "未付款";
          else if (newStatus === "refunded") statusText = "已退款";

          addToast(`訂單 ${orderId} 付款狀態已變更為「${statusText}」`, "success");
          
          // 如果從未付款改為已付款，產生通知
          if (oldStatus === "unpaid" && newStatus === "paid") {
            const newNotif = {
              id: Date.now(),
              type: "order",
              title: "付款成功",
              message: `顧客 ${order.customer.name} 已完成訂單 ${orderId} 的付款`,
              time: "剛剛",
              read: false
            };
            setNotifications((prev) => [newNotif, ...prev]);
          }

          return { ...order, paymentStatus: newStatus };
        }
        return order;
      })
    );
  };

  // 6. 變更出貨狀態與填寫物流資訊
  const updateShipmentStatus = (orderId, newStatus, trackingNum = "", carrierName = "") => {
    setOrders((prevOrders) =>
      prevOrders.map((order) => {
        if (order.id === orderId) {
          const updatedOrder = { ...order, shipmentStatus: newStatus };
          
          if (trackingNum) updatedOrder.trackingNumber = trackingNum;
          if (carrierName) updatedOrder.carrier = carrierName;
          
          // 如果是一鍵快速出貨，且未填寫物流資料，給予預設物流
          if (newStatus === "shipped" && !updatedOrder.trackingNumber) {
            updatedOrder.carrier = "黑貓宅急便";
            updatedOrder.trackingNumber = "TC" + Math.floor(100000000 + Math.random() * 900000000);
          } else if (newStatus === "delivered" && !updatedOrder.trackingNumber) {
            updatedOrder.carrier = "順豐速運";
            updatedOrder.trackingNumber = "SF" + Math.floor(1000000000 + Math.random() * 9000000000);
          }

          let statusText = "";
          if (newStatus === "pending") statusText = "待出貨";
          else if (newStatus === "processing") statusText = "配貨中";
          else if (newStatus === "shipped") statusText = "已發貨/運送中";
          else if (newStatus === "delivered") statusText = "已送達";
          else if (newStatus === "cancelled") statusText = "已取消";

          addToast(`訂單 ${orderId} 物流狀態已更新為「${statusText}」`, "info");

          // 新增物流出貨通知
          const newNotif = {
            id: Date.now(),
            type: "shipment",
            title: `物流進度：${statusText}`,
            message: `訂單 ${orderId} (${order.customer.name}) 已變更為 ${statusText} ${updatedOrder.trackingNumber ? `[${updatedOrder.carrier}: ${updatedOrder.trackingNumber}]` : ''}`,
            time: "剛剛",
            read: false
          };
          setNotifications((prev) => [newNotif, ...prev]);

          return updatedOrder;
        }
        return order;
      })
    );
  };

  // 7. 取消訂單
  const cancelOrder = (orderId) => {
    setOrders((prevOrders) =>
      prevOrders.map((order) => {
        if (order.id === orderId) {
          addToast(`訂單 ${orderId} 已被安全取消`, "warning");
          
          const newNotif = {
            id: Date.now(),
            type: "warning",
            title: "訂單已取消",
            message: `管理員已取消了 ${order.customer.name} 的訂單 (#${orderId})`,
            time: "剛剛",
            read: false
          };
          setNotifications((prev) => [newNotif, ...prev]);

          return {
            ...order,
            shipmentStatus: "cancelled",
            paymentStatus: order.paymentStatus === "paid" ? "refunded" : order.paymentStatus
          };
        }
        return order;
      })
    );
  };

  // 8. 建立新訂單 (後台模擬買家下單)
  const createMockOrder = (customerName, productPrice) => {
    const nextIdNum = 5000 + orders.length + 1;
    const newOrder = {
      id: `ORD-2026-${nextIdNum}`,
      customer: {
        name: customerName,
        email: `${customerName === '張山' ? 'sam' : 'user'}@example.com`,
        phone: "0900-111-222",
        address: "台中市西區公益路68號"
      },
      items: [
        { id: "P009", name: "體驗型模擬精緻商品", category: "生活百貨", price: productPrice, quantity: 1, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100&q=80" }
      ],
      totalAmount: productPrice,
      paymentStatus: "paid",
      shipmentStatus: "pending",
      trackingNumber: "",
      carrier: "",
      createdAt: new Date().toISOString()
    };

    setOrders((prev) => [newOrder, ...prev]);
    
    // 發布通知與 Toast
    addToast(`成功在後台模擬買家下單：${customerName} (#${newOrder.id})`, "success");
    const newNotif = {
      id: Date.now(),
      type: "order",
      title: "全新訂單成立",
      message: `顧客 ${customerName} 下單了模擬商品，總金額 $${productPrice} 元`,
      time: "剛剛",
      read: false
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  // 9. 清除/標記通知已讀
  const markNotificationsAsRead = () => {
    setNotifications((prev) =>
      prev.map((n) => ({ ...n, read: true }))
    );
    addToast("所有系統通知已標記為已讀", "info");
  };

  const clearNotification = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <DashboardContext.Provider
      value={{
        orders,
        notifications,
        toasts,
        theme,
        currentTab,
        setCurrentTab,
        toggleTheme,
        updatePaymentStatus,
        updateShipmentStatus,
        cancelOrder,
        createMockOrder,
        markNotificationsAsRead,
        clearNotification,
        addToast,
        removeToast
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboard = () => {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return context;
};
