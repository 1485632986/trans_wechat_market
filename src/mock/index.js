const banners = [
  { id: 1, image: '/static/images/banner1.png', link: '/pages/product/detail?id=1' },
  { id: 2, image: '/static/images/banner2.png', link: '/pages/product/detail?id=5' },
  { id: 3, image: '/static/images/banner3.png', link: '' }
]

const products = [
  { id: 1, name: 'iPhone 15 Pro Max 256GB 原色钛金属', image: '/static/images/p1.png', price: 9999, originalPrice: 10999, sales: 5820, stock: 100, seriesId: 1, description: 'iPhone 15 Pro Max，搭载 A17 Pro 芯片，钛金属设计，48MP 主摄像头系统，USB-C 接口。' },
  { id: 2, name: 'iPhone 15 Pro 128GB 黑色钛金属', image: '/static/images/p2.png', price: 7999, originalPrice: 8999, sales: 3200, stock: 80, seriesId: 1, description: 'iPhone 15 Pro，A17 Pro 芯片，钛金属设计，操作按钮，48MP 主摄。' },
  { id: 3, name: 'iPhone 15 128GB 粉色', image: '/static/images/p3.png', price: 5999, originalPrice: 6299, sales: 8100, stock: 200, seriesId: 2, description: 'iPhone 15，A16 仿生芯片，灵动岛，48MP 主摄，USB-C。' },
  { id: 4, name: 'iPhone 15 Plus 256GB 蓝色', image: '/static/images/p4.png', price: 6999, originalPrice: 7299, sales: 2400, stock: 150, seriesId: 2, description: 'iPhone 15 Plus，6.7 英寸大屏，A16 仿生芯片，超长续航。' },
  { id: 5, name: 'iPhone 14 Pro 256GB 暗紫色', image: '/static/images/p5.png', price: 6499, originalPrice: 8899, sales: 12000, stock: 50, seriesId: 3, description: 'iPhone 14 Pro，A16 仿生芯片，灵动岛，48MP 主摄，常亮显示。' },
  { id: 6, name: 'iPhone 14 128GB 午夜色', image: '/static/images/p6.png', price: 4299, originalPrice: 5999, sales: 15000, stock: 300, seriesId: 3, description: 'iPhone 14，A15 仿生芯片，双摄系统，车祸检测功能。' },
  { id: 7, name: 'Samsung Galaxy S24 Ultra 12+256', image: '/static/images/p7.png', price: 9699, originalPrice: 10199, sales: 3100, stock: 60, seriesId: 4, description: 'Galaxy S24 Ultra，骁龙 8 Gen 3，S Pen，2 亿像素主摄，Galaxy AI。' },
  { id: 8, name: 'Samsung Galaxy S24+ 12+256', image: '/static/images/p8.png', price: 7499, originalPrice: 7999, sales: 2200, stock: 90, seriesId: 4, description: 'Galaxy S24+，6.7 英寸 AMOLED，骁龙 8 Gen 3，Galaxy AI。' },
  { id: 9, name: 'iPad Pro M4 11英寸 256GB', image: '/static/images/p9.png', price: 8999, originalPrice: 9599, sales: 1800, stock: 70, seriesId: 5, description: 'iPad Pro M4 芯片，超精视网膜 XDR 显示屏，Apple Pencil Pro 支持。' },
  { id: 10, name: 'iPad Air M2 10.9英寸 128GB', image: '/static/images/p10.png', price: 4799, originalPrice: 4999, sales: 4500, stock: 120, seriesId: 5, description: 'iPad Air M2 芯片，10.9 英寸液态视网膜显示屏，妙控键盘支持。' },
  { id: 11, name: 'MacBook Air M3 13英寸 8+256', image: '/static/images/p11.png', price: 8999, originalPrice: 9499, sales: 2600, stock: 45, seriesId: 6, description: 'MacBook Air M3 芯片，13.6 英寸液态视网膜显示屏，18 小时续航。' },
  { id: 12, name: 'MacBook Pro M3 Pro 14英寸 18+512', image: '/static/images/p12.png', price: 14999, originalPrice: 16999, sales: 1200, stock: 30, seriesId: 6, description: 'MacBook Pro M3 Pro 芯片，14.2 英寸 XDR 显示屏，MagSafe 充电。' }
]

const seriesList = [
  { id: 1, name: 'iPhone 15 系列', image: '/static/images/series1.png' },
  { id: 2, name: 'iPhone 15 标准系列', image: '/static/images/series2.png' },
  { id: 3, name: 'iPhone 14 系列', image: '/static/images/series3.png' },
  { id: 4, name: 'Samsung S24 系列', image: '/static/images/series4.png' },
  { id: 5, name: 'iPad 系列', image: '/static/images/series5.png' },
  { id: 6, name: 'MacBook 系列', image: '/static/images/series6.png' }
]

const seriesItems = {
  1: [
    { id: 101, name: 'iPhone 15 Pro Max', image: '/static/images/p1.png', seriesId: 1 },
    { id: 102, name: 'iPhone 15 Pro', image: '/static/images/p2.png', seriesId: 1 }
  ],
  2: [
    { id: 201, name: 'iPhone 15', image: '/static/images/p3.png', seriesId: 2 },
    { id: 202, name: 'iPhone 15 Plus', image: '/static/images/p4.png', seriesId: 2 }
  ],
  3: [
    { id: 301, name: 'iPhone 14 Pro', image: '/static/images/p5.png', seriesId: 3 },
    { id: 302, name: 'iPhone 14', image: '/static/images/p6.png', seriesId: 3 }
  ],
  4: [
    { id: 401, name: 'Galaxy S24 Ultra', image: '/static/images/p7.png', seriesId: 4 },
    { id: 402, name: 'Galaxy S24+', image: '/static/images/p8.png', seriesId: 4 }
  ],
  5: [
    { id: 501, name: 'iPad Pro M4', image: '/static/images/p9.png', seriesId: 5 },
    { id: 502, name: 'iPad Air M2', image: '/static/images/p10.png', seriesId: 5 }
  ],
  6: [
    { id: 601, name: 'MacBook Air M3', image: '/static/images/p11.png', seriesId: 6 },
    { id: 602, name: 'MacBook Pro M3', image: '/static/images/p12.png', seriesId: 6 }
  ]
}

const orders = [
  { id: 'ORD20260501001', status: 1, statusText: '待付款', totalPrice: 9999, createTime: '2026-05-01 10:30:00', items: [{ name: 'iPhone 15 Pro Max 256GB', image: '/static/images/p1.png', price: 9999, quantity: 1 }] },
  { id: 'ORD20260430002', status: 2, statusText: '已付款', totalPrice: 7999, createTime: '2026-04-30 14:20:00', items: [{ name: 'iPhone 15 Pro 128GB', image: '/static/images/p2.png', price: 7999, quantity: 1 }] },
  { id: 'ORD20260428003', status: 3, statusText: '已发货', totalPrice: 5999, createTime: '2026-04-28 09:15:00', items: [{ name: 'iPhone 15 128GB 粉色', image: '/static/images/p3.png', price: 5999, quantity: 1 }] },
  { id: 'ORD20260425004', status: 5, statusText: '退款中', totalPrice: 4299, createTime: '2026-04-25 16:45:00', items: [{ name: 'iPhone 14 128GB', image: '/static/images/p6.png', price: 4299, quantity: 1 }] }
]

const favorites = [
  { id: 1, productId: 1, name: 'iPhone 15 Pro Max 256GB', image: '/static/images/p1.png', price: 9999 },
  { id: 2, productId: 7, name: 'Samsung Galaxy S24 Ultra', image: '/static/images/p7.png', price: 9699 }
]

const coupons = [
  { id: 1, name: '新人专享券', type: 'discount', value: 50, minAmount: 200, status: 1, statusText: '可使用', expireTime: '2026-06-01' },
  { id: 2, name: '满1000减100', type: 'reduce', value: 100, minAmount: 1000, status: 1, statusText: '可使用', expireTime: '2026-05-31' },
  { id: 3, name: '618大促券', type: 'reduce', value: 200, minAmount: 5000, status: 2, statusText: '已使用', expireTime: '2026-06-18' }
]

const mockData = {
  'GET /api/banners': { code: 0, data: banners, message: 'ok' },
  'GET /api/products': { code: 0, data: { records: products, total: products.length }, message: 'ok' },
  'GET /api/products/{id}': { code: 0, data: products[0], message: 'ok' },
  'GET /api/category/series': { code: 0, data: seriesList, message: 'ok' },
  'GET /api/category/series/{id}/items': { code: 0, data: [], message: 'ok' },
  'GET /api/cart': { code: 0, data: [], message: 'ok' },
  'POST /api/cart': { code: 0, data: null, message: 'ok' },
  'PUT /api/cart/{id}': { code: 0, data: null, message: 'ok' },
  'DELETE /api/cart/{id}': { code: 0, data: null, message: 'ok' },
  'DELETE /api/cart': { code: 0, data: null, message: 'ok' },
  'POST /api/cart/sync': { code: 0, data: null, message: 'ok' },
  'GET /api/orders': { code: 0, data: { records: orders, total: orders.length }, message: 'ok' },
  'GET /api/orders/{id}': { code: 0, data: orders[0], message: 'ok' },
  'POST /api/orders': { code: 0, data: { orderId: 'ORD_NEW_001' }, message: 'ok' },
  'POST /api/orders/{id}/cancel': { code: 0, data: null, message: 'ok' },
  'POST /api/orders/{id}/confirm': { code: 0, data: null, message: 'ok' },
  'POST /api/orders/{id}/refund': { code: 0, data: null, message: 'ok' },
  'GET /api/user/profile': { code: 0, data: { id: 1, nickname: '测试用户', avatar: '/static/images/avatar-default.png', phone: '138****8888' }, message: 'ok' },
  'POST /api/user/login': { code: 0, data: { token: 'mock_token_123456', userInfo: { id: 1, nickname: '测试用户', avatar: '/static/images/avatar-default.png' } }, message: 'ok' },
  'POST /api/user/profile': { code: 0, data: null, message: 'ok' },
  'GET /api/user/favorites': { code: 0, data: { records: favorites, total: favorites.length }, message: 'ok' },
  'POST /api/user/favorites': { code: 0, data: null, message: 'ok' },
  'POST /api/user/favorites/{id}/remove': { code: 0, data: null, message: 'ok' },
  'GET /api/user/coupons': { code: 0, data: { records: coupons, total: coupons.length }, message: 'ok' }
}

export default mockData
