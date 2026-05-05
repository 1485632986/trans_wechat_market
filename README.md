# 算法商城小程序

基于 uni-app (Vue 2) + Vuex + uView 2.0 构建的微信小程序商城。

## 技术栈

- **框架**: uni-app (Vue 2)
- **状态管理**: Vuex
- **UI 组件库**: uView 2.0
- **构建工具**: HBuilderX

## 目录结构

```
src/
├── pages/          # 页面（首页、分类、购物车、我的）
├── components/     # 公共组件（ProductCard、EmptyState、Loading）
├── api/            # API 接口封装
├── store/          # Vuex 状态管理
├── utils/          # 工具函数
├── mock/           # Mock 数据
└── static/         # 静态资源
```

## 模块说明

| 模块 | 路径 | 功能 |
|------|------|------|
| 首页 | pages/index | Banner 轮播、商品列表、搜索 |
| 分类 | pages/category | 左右分栏、系列筛选 |
| 购物车 | pages/cart | 商品管理、全选、结算 |
| 我的 | pages/user | 个人中心、订单入口 |
| 订单 | pages/order | 订单列表(待付款/已付款/已发货/退款)、订单详情 |
| 收藏 | pages/favorites | 收藏列表、取消收藏 |
| 卡券 | pages/coupons | 优惠券管理 |
| 客服 | pages/customer-service | 在线客服、电话客服、FAQ |

## 开发

1. 使用 HBuilderX 打开项目
2. 安装依赖: `npm install`
3. 运行到微信小程序: 顶部菜单 → 运行 → 运行到小程序模拟器 → 微信开发者工具

## 当前状态

后端接口使用 Mock 数据，切换为真实接口时修改 `src/api/request.js` 中的 `USE_MOCK` 为 `false` 并配置 `BASE_URL`。
