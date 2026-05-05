# 算法商城小程序 — 后端 API 接口文档

> 本文档定义前端小程序所需的全部后端接口，供 Java 后端开发参考。

---

## 一、通用约定

### 1.1 基础信息

| 项目 | 说明 |
|------|------|
| 基础路径 | `/api` |
| 协议 | HTTPS |
| 数据格式 | `application/json` |
| 字符编码 | UTF-8 |

### 1.2 认证方式

采用 **JWT Bearer Token** 认证。登录成功后返回 `token`，前端存储后在每次请求中携带：

```
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
```

Token 有效期建议 7 天，过期返回 `code: 401`，前端自动清除本地 Token 并跳转登录。

### 1.3 统一响应格式

```json
{
  "code": 0,
  "data": {},
  "message": "ok"
}
```

| 字段 | 类型 | 说明 |
|------|------|------|
| `code` | int | 状态码，`0` 表示成功，非 0 为错误码 |
| `data` | any | 业务数据，失败时可为 `null` |
| `message` | string | 提示信息 |

### 1.4 通用错误码

| code | 说明 |
|------|------|
| `0` | 成功 |
| `401` | 未登录或 Token 过期 |
| `403` | 无权限 |
| `404` | 资源不存在 |
| `500` | 服务器内部错误 |
| `1001` | 参数校验失败 |
| `1002` | 商品库存不足 |
| `1003` | 订单状态不允许此操作 |
| `1004` | 优惠券不可用 |

### 1.5 分页参数约定

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `page` | int | 否 | 1 | 页码，从 1 开始 |
| `size` | int | 否 | 10 | 每页条数，最大 100 |

分页响应格式：

```json
{
  "code": 0,
  "data": {
    "records": [],
    "total": 0
  },
  "message": "ok"
}
```

---

## 二、数据模型定义

### 2.1 商品 Product

| 字段 | 类型 | 说明 |
|------|------|------|
| `id` | Long | 商品 ID |
| `name` | String | 商品名称 |
| `image` | String | 商品主图 URL |
| `images` | String[] | 商品轮播图 URL 数组（详情接口返回） |
| `price` | BigDecimal | 售价（单位：元） |
| `originalPrice` | BigDecimal | 原价（可选，用于展示划线价） |
| `sales` | Integer | 销量 |
| `stock` | Integer | 库存数量 |
| `seriesId` | Long | 所属系列 ID |
| `description` | String | 商品详情描述（富文本或纯文本） |
| `createTime` | String | 创建时间 `yyyy-MM-dd HH:mm:ss` |

### 2.2 商品系列 Series

| 字段 | 类型 | 说明 |
|------|------|------|
| `id` | Long | 系列 ID |
| `name` | String | 系列名称（如 "iPhone 15 系列"） |
| `image` | String | 系列封面图 URL |

### 2.3 购物车项 CartItem

| 字段 | 类型 | 说明 |
|------|------|------|
| `id` | Long | 购物车记录 ID |
| `productId` | Long | 商品 ID |
| `name` | String | 商品名称 |
| `image` | String | 商品图片 |
| `price` | BigDecimal | 商品单价 |
| `quantity` | Integer | 数量 |
| `selected` | Boolean | 是否选中 |
| `stock` | Integer | 商品当前库存 |

### 2.4 订单 Order

| 字段 | 类型 | 说明 |
|------|------|------|
| `id` | String | 订单编号（如 "ORD20260501001"） |
| `status` | Integer | 订单状态码 |
| `statusText` | String | 状态文案 |
| `totalPrice` | BigDecimal | 订单总金额 |
| `createTime` | String | 下单时间 `yyyy-MM-dd HH:mm:ss` |
| `items` | OrderItem[] | 订单商品列表 |

### 2.5 订单项 OrderItem

| 字段 | 类型 | 说明 |
|------|------|------|
| `name` | String | 商品名称 |
| `image` | String | 商品图片 |
| `price` | BigDecimal | 商品单价 |
| `quantity` | Integer | 购买数量 |

### 2.6 订单状态枚举

| status | statusText | 说明 |
|--------|-----------|------|
| `1` | 待付款 | 用户下单未支付 |
| `2` | 已付款 | 支付成功，待发货 |
| `3` | 已发货 | 商家已发货 |
| `4` | 已完成 | 用户确认收货 |
| `5` | 退款中 | 用户申请退款 |
| `6` | 已退款 | 退款完成 |

### 2.7 用户信息 UserInfo

| 字段 | 类型 | 说明 |
|------|------|------|
| `id` | Long | 用户 ID |
| `nickname` | String | 昵称 |
| `avatar` | String | 头像 URL |
| `phone` | String | 手机号（脱敏：`138****8888`） |

### 2.8 收藏项 Favorite

| 字段 | 类型 | 说明 |
|------|------|------|
| `id` | Long | 收藏记录 ID |
| `productId` | Long | 商品 ID |
| `name` | String | 商品名称 |
| `image` | String | 商品图片 |
| `price` | BigDecimal | 商品价格 |

### 2.9 优惠券 Coupon

| 字段 | 类型 | 说明 |
|------|------|------|
| `id` | Long | 优惠券 ID |
| `name` | String | 优惠券名称 |
| `type` | String | 类型：`discount`(折扣) / `reduce`(满减) |
| `value` | Number | 值：折扣为百分比（如 50 代表 5 折），满减为金额 |
| `minAmount` | BigDecimal | 最低使用金额 |
| `status` | Integer | 状态：`1`=可使用，`2`=已使用，`3`=已过期 |
| `statusText` | String | 状态文案 |
| `expireTime` | String | 过期日期 `yyyy-MM-dd` |

### 2.10 Banner

| 字段 | 类型 | 说明 |
|------|------|------|
| `id` | Long | Banner ID |
| `image` | String | 轮播图 URL |
| `link` | String | 点击跳转路径（小程序页面路径，可为空） |

---

## 三、接口详细定义

### 3.1 首页模块

#### 3.1.1 获取首页轮播图

```
GET /api/banners
```

**请求参数：** 无

**响应：**

```json
{
  "code": 0,
  "data": [
    {
      "id": 1,
      "image": "https://cdn.example.com/banner1.jpg",
      "link": "/pages/product/detail?id=1"
    },
    {
      "id": 2,
      "image": "https://cdn.example.com/banner2.jpg",
      "link": ""
    }
  ],
  "message": "ok"
}
```

**前端调用位置：** `src/pages/index/index.vue` → `loadBanners()`

---

#### 3.1.2 获取商品列表（分页 + 搜索 + 筛选）

```
GET /api/products
```

**请求参数：**

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `keyword` | String | 否 | 搜索关键字（匹配商品名称） |
| `seriesId` | Long | 否 | 按系列筛选 |
| `page` | Integer | 否 | 页码，默认 1 |
| `size` | Integer | 否 | 每页条数，默认 10 |

**响应：**

```json
{
  "code": 0,
  "data": {
    "records": [
      {
        "id": 1,
        "name": "iPhone 15 Pro Max 256GB 原色钛金属",
        "image": "https://cdn.example.com/p1.jpg",
        "price": 9999.00,
        "originalPrice": 10999.00,
        "sales": 5820,
        "stock": 100,
        "seriesId": 1
      }
    ],
    "total": 12
  },
  "message": "ok"
}
```

**前端调用位置：**
- `src/pages/index/index.vue` → `loadProducts()`
- `src/pages/category-detail/index.vue` → `loadProducts()`（通过 `getProductsBySeries` 传入 `seriesId`）
- 搜索页（待实现）

---

#### 3.1.3 获取商品详情

```
GET /api/products/{id}
```

**路径参数：**

| 参数 | 类型 | 说明 |
|------|------|------|
| `id` | Long | 商品 ID |

**响应：**

```json
{
  "code": 0,
  "data": {
    "id": 1,
    "name": "iPhone 15 Pro Max 256GB 原色钛金属",
    "image": "https://cdn.example.com/p1.jpg",
    "images": [
      "https://cdn.example.com/p1_1.jpg",
      "https://cdn.example.com/p1_2.jpg"
    ],
    "price": 9999.00,
    "originalPrice": 10999.00,
    "sales": 5820,
    "stock": 100,
    "seriesId": 1,
    "description": "iPhone 15 Pro Max，搭载 A17 Pro 芯片，钛金属设计..."
  },
  "message": "ok"
}
```

**前端调用位置：** `src/pages/product/detail.vue` → `loadDetail()`

---

### 3.2 分类模块

#### 3.2.1 获取系列列表

```
GET /api/category/series
```

**请求参数：** 无

**响应：**

```json
{
  "code": 0,
  "data": [
    { "id": 1, "name": "iPhone 15 系列", "image": "https://cdn.example.com/series1.jpg" },
    { "id": 2, "name": "iPhone 15 标准系列", "image": "https://cdn.example.com/series2.jpg" },
    { "id": 3, "name": "iPhone 14 系列", "image": "https://cdn.example.com/series3.jpg" }
  ],
  "message": "ok"
}
```

**前端调用位置：** `src/pages/category/index.vue` → `loadSeries()`

---

#### 3.2.2 获取系列下的子项

```
GET /api/category/series/{id}/items
```

**路径参数：**

| 参数 | 类型 | 说明 |
|------|------|------|
| `id` | Long | 系列 ID |

**响应：**

```json
{
  "code": 0,
  "data": [
    { "id": 101, "name": "iPhone 15 Pro Max", "image": "https://cdn.example.com/p1.jpg", "seriesId": 1 },
    { "id": 102, "name": "iPhone 15 Pro", "image": "https://cdn.example.com/p2.jpg", "seriesId": 1 }
  ],
  "message": "ok"
}
```

**前端调用位置：** `src/pages/category/index.vue` → `loadSeriesItems()`

---

### 3.3 购物车模块

> 以下接口均需登录（`Authorization` 头必填）。

#### 3.3.1 获取购物车列表

```
GET /api/cart
```

**请求参数：** 无

**响应：**

```json
{
  "code": 0,
  "data": [
    {
      "id": 1001,
      "productId": 1,
      "name": "iPhone 15 Pro Max 256GB",
      "image": "https://cdn.example.com/p1.jpg",
      "price": 9999.00,
      "quantity": 1,
      "selected": true,
      "stock": 100
    }
  ],
  "message": "ok"
}
```

**前端调用位置：** `src/store/cart.js` → `syncCartFromServer()`

---

#### 3.3.2 添加商品到购物车

```
POST /api/cart
```

**请求体：**

```json
{
  "productId": 1,
  "quantity": 1
}
```

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `productId` | Long | 是 | 商品 ID |
| `quantity` | Integer | 否 | 数量，默认 1 |

**响应：**

```json
{ "code": 0, "data": null, "message": "ok" }
```

**业务规则：**
- 若商品已在购物车中，累加数量
- 添加前校验商品库存

**前端调用位置：** `src/pages/product/detail.vue` → `addToCart()`

---

#### 3.3.3 更新购物车商品数量

```
PUT /api/cart/{id}
```

**路径参数：**

| 参数 | 类型 | 说明 |
|------|------|------|
| `id` | Long | 购物车记录 ID |

**请求体：**

```json
{ "quantity": 2 }
```

**响应：**

```json
{ "code": 0, "data": null, "message": "ok" }
```

**业务规则：**
- 数量不能小于 1
- 数量不能超过商品库存

**前端调用位置：** `src/pages/cart/index.vue` → `changeQty()`

---

#### 3.3.4 删除购物车单个商品

```
DELETE /api/cart/{id}
```

**路径参数：**

| 参数 | 类型 | 说明 |
|------|------|------|
| `id` | Long | 购物车记录 ID |

**响应：**

```json
{ "code": 0, "data": null, "message": "ok" }
```

**前端调用位置：** `src/pages/cart/index.vue` → `removeItem()`

---

#### 3.3.5 清空购物车

```
DELETE /api/cart
```

**请求参数：** 无

**响应：**

```json
{ "code": 0, "data": null, "message": "ok" }
```

---

#### 3.3.6 同步本地购物车到服务端

```
POST /api/cart/sync
```

**请求体：**

```json
[
  { "productId": 1, "quantity": 2, "selected": true },
  { "productId": 3, "quantity": 1, "selected": false }
]
```

**响应：**

```json
{ "code": 0, "data": null, "message": "ok" }
```

**业务规则：**
- 登录成功后，前端将本地购物车同步到后端
- 后端以合并策略处理：相同商品累加数量，不存在则新增

**前端调用位置：** `src/store/cart.js` → `syncCartFromServer()`（登录成功时触发）

---

### 3.4 订单模块

> 以下接口均需登录。

#### 3.4.1 获取订单列表

```
GET /api/orders
```

**请求参数：**

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `status` | Integer | 否 | 按状态筛选（1/2/3/4/5/6） |
| `page` | Integer | 否 | 页码 |
| `size` | Integer | 否 | 每页条数 |

**响应：**

```json
{
  "code": 0,
  "data": {
    "records": [
      {
        "id": "ORD20260501001",
        "status": 1,
        "statusText": "待付款",
        "totalPrice": 9999.00,
        "createTime": "2026-05-01 10:30:00",
        "items": [
          {
            "name": "iPhone 15 Pro Max 256GB",
            "image": "https://cdn.example.com/p1.jpg",
            "price": 9999.00,
            "quantity": 1
          }
        ]
      }
    ],
    "total": 4
  },
  "message": "ok"
}
```

**前端调用位置：** `src/pages/order/list.vue` → `loadOrders()`

---

#### 3.4.2 获取订单详情

```
GET /api/orders/{id}
```

**路径参数：**

| 参数 | 类型 | 说明 |
|------|------|------|
| `id` | String | 订单编号 |

**响应：** 与 3.4.1 中单条 Order 结构相同。

**前端调用位置：** `src/pages/order/detail.vue` → `loadDetail()`

---

#### 3.4.3 创建订单

```
POST /api/orders
```

**请求体：**

```json
{
  "items": [
    { "productId": 1, "quantity": 1 },
    { "productId": 2, "quantity": 2 }
  ],
  "addressId": 1,
  "couponId": 1,
  "remark": ""
}
```

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `items` | Array | 是 | 下单商品列表，每项含 `productId` 和 `quantity` |
| `addressId` | Long | 否 | 收货地址 ID |
| `couponId` | Long | 否 | 优惠券 ID |
| `remark` | String | 否 | 订单备注 |

**响应：**

```json
{
  "code": 0,
  "data": { "orderId": "ORD20260505001" },
  "message": "ok"
}
```

**业务规则：**
- 校验商品库存
- 扣减库存
- 如使用优惠券，标记优惠券为已使用
- 自动移除购物车中已下单的商品
- 订单初始状态为 `1`（待付款）

**前端调用位置：** `src/store/cart.js` → `checkout()` 跳转后调用

---

#### 3.4.4 取消订单

```
POST /api/orders/{id}/cancel
```

**路径参数：**

| 参数 | 类型 | 说明 |
|------|------|------|
| `id` | String | 订单编号 |

**请求体：** 无

**响应：**

```json
{ "code": 0, "data": null, "message": "ok" }
```

**业务规则：**
- 仅订单状态为 `1`（待付款）时可取消
- 取消后恢复库存
- 如使用优惠券，恢复优惠券状态

**前端调用位置：** `src/pages/order/detail.vue` → `handleCancel()`

---

#### 3.4.5 确认收货

```
POST /api/orders/{id}/confirm
```

**路径参数：**

| 参数 | 类型 | 说明 |
|------|------|------|
| `id` | String | 订单编号 |

**请求体：** 无

**响应：**

```json
{ "code": 0, "data": null, "message": "ok" }
```

**业务规则：**
- 仅订单状态为 `3`（已发货）时可确认收货
- 状态变更为 `4`（已完成）

**前端调用位置：** `src/pages/order/detail.vue` → `handleConfirm()`

---

#### 3.4.6 申请退款

```
POST /api/orders/{id}/refund
```

**路径参数：**

| 参数 | 类型 | 说明 |
|------|------|------|
| `id` | String | 订单编号 |

**请求体：**

```json
{ "reason": "用户主动退款" }
```

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `reason` | String | 是 | 退款原因 |

**响应：**

```json
{ "code": 0, "data": null, "message": "ok" }
```

**业务规则：**
- 仅订单状态为 `2`（已付款）时可申请退款
- 状态变更为 `5`（退款中）
- 实际退款需后端对接支付渠道处理

**前端调用位置：** `src/pages/order/detail.vue` → `handleRefund()`

---

### 3.5 用户模块

#### 3.5.1 微信登录

```
POST /api/user/login
```

**请求体：**

```json
{ "code": "0a3lGd000xxxxx" }
```

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `code` | String | 是 | 微信 `wx.login()` 返回的临时登录凭证 |

**响应：**

```json
{
  "code": 0,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "userInfo": {
      "id": 1,
      "nickname": "测试用户",
      "avatar": "https://cdn.example.com/avatar.jpg"
    }
  },
  "message": "ok"
}
```

**业务流程（后端）：**
1. 用微信 `code` 调用微信 `code2session` 接口获取 `openid` 和 `session_key`
2. 根据 `openid` 查询或创建用户
3. 生成 JWT Token 返回

**前端调用位置：** `src/store/user.js` → `login()` action

---

#### 3.5.2 获取用户信息

```
GET /api/user/profile
```

**请求参数：** 无

**响应：**

```json
{
  "code": 0,
  "data": {
    "id": 1,
    "nickname": "测试用户",
    "avatar": "https://cdn.example.com/avatar.jpg",
    "phone": "138****8888"
  },
  "message": "ok"
}
```

**前端调用位置：** `src/store/user.js` → `fetchProfile()`，`src/pages/user/index.vue` → `onShow()`

---

#### 3.5.3 更新用户信息

```
POST /api/user/profile
```

**请求体：**

```json
{ "nickname": "新昵称", "avatar": "https://cdn.example.com/new-avatar.jpg" }
```

**响应：**

```json
{ "code": 0, "data": null, "message": "ok" }
```

---

#### 3.5.4 获取收藏列表

```
GET /api/user/favorites
```

**请求参数：**

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `page` | Integer | 否 | 页码 |
| `size` | Integer | 否 | 每页条数 |

**响应：**

```json
{
  "code": 0,
  "data": {
    "records": [
      { "id": 1, "productId": 1, "name": "iPhone 15 Pro Max", "image": "...", "price": 9999.00 }
    ],
    "total": 2
  },
  "message": "ok"
}
```

**前端调用位置：** `src/pages/favorites/index.vue` → `loadFavorites()`

---

#### 3.5.5 添加收藏

```
POST /api/user/favorites
```

**请求体：**

```json
{ "productId": 1 }
```

**响应：**

```json
{ "code": 0, "data": null, "message": "ok" }
```

**前端调用位置：** `src/pages/product/detail.vue` → `toggleFavorite()`

---

#### 3.5.6 取消收藏

```
POST /api/user/favorites/{productId}/remove
```

**路径参数：**

| 参数 | 类型 | 说明 |
|------|------|------|
| `productId` | Long | 商品 ID |

**响应：**

```json
{ "code": 0, "data": null, "message": "ok" }
```

**前端调用位置：**
- `src/pages/product/detail.vue` → `toggleFavorite()`
- `src/pages/favorites/index.vue` → `removeFav()`

---

#### 3.5.7 获取优惠券列表

```
GET /api/user/coupons
```

**请求参数：**

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `status` | Integer | 否 | 按状态筛选：1=可使用，2=已使用，3=已过期 |
| `page` | Integer | 否 | 页码 |
| `size` | Integer | 否 | 每页条数 |

**响应：**

```json
{
  "code": 0,
  "data": {
    "records": [
      {
        "id": 1,
        "name": "新人专享券",
        "type": "reduce",
        "value": 50,
        "minAmount": 200,
        "status": 1,
        "statusText": "可使用",
        "expireTime": "2026-06-01"
      }
    ],
    "total": 3
  },
  "message": "ok"
}
```

**前端调用位置：** `src/pages/coupons/index.vue` → `loadCoupons()`

---

## 四、接口总览

| 序号 | 方法 | 路径 | 认证 | 说明 |
|------|------|------|------|------|
| 1 | GET | `/api/banners` | 否 | 首页轮播图 |
| 2 | GET | `/api/products` | 否 | 商品列表（分页/搜索/筛选） |
| 3 | GET | `/api/products/{id}` | 否 | 商品详情 |
| 4 | GET | `/api/category/series` | 否 | 系列列表 |
| 5 | GET | `/api/category/series/{id}/items` | 否 | 系列子项列表 |
| 6 | GET | `/api/cart` | 是 | 购物车列表 |
| 7 | POST | `/api/cart` | 是 | 添加到购物车 |
| 8 | PUT | `/api/cart/{id}` | 是 | 更新购物车数量 |
| 9 | DELETE | `/api/cart/{id}` | 是 | 删除购物车商品 |
| 10 | DELETE | `/api/cart` | 是 | 清空购物车 |
| 11 | POST | `/api/cart/sync` | 是 | 同步本地购物车 |
| 12 | GET | `/api/orders` | 是 | 订单列表 |
| 13 | GET | `/api/orders/{id}` | 是 | 订单详情 |
| 14 | POST | `/api/orders` | 是 | 创建订单 |
| 15 | POST | `/api/orders/{id}/cancel` | 是 | 取消订单 |
| 16 | POST | `/api/orders/{id}/confirm` | 是 | 确认收货 |
| 17 | POST | `/api/orders/{id}/refund` | 是 | 申请退款 |
| 18 | POST | `/api/user/login` | 否 | 微信登录 |
| 19 | GET | `/api/user/profile` | 是 | 获取用户信息 |
| 20 | POST | `/api/user/profile` | 是 | 更新用户信息 |
| 21 | GET | `/api/user/favorites` | 是 | 收藏列表 |
| 22 | POST | `/api/user/favorites` | 是 | 添加收藏 |
| 23 | POST | `/api/user/favorites/{productId}/remove` | 是 | 取消收藏 |
| 24 | GET | `/api/user/coupons` | 是 | 优惠券列表 |

---

## 五、后端建议技术栈

| 组件 | 推荐 |
|------|------|
| 框架 | Spring Boot 2.7+ / 3.x |
| ORM | MyBatis-Plus |
| 认证 | Spring Security + JWT（jjwt） |
| 数据库 | MySQL 8.0 |
| 缓存 | Redis（Token 存储、热点数据） |
| 微信对接 | WxJava（weixin-java-miniapp） |
| 接口文档 | Swagger / Knife4j |
| 支付 | 微信支付 API v3 |

---

## 六、微信小程序 AppID 配置

前端 `src/manifest.json` 中需要填入：

```json
{
  "mp-weixin": {
    "appid": "wx你的AppID"
  }
}
```

后端 `application.yml` 中需要配置：

```yaml
wx:
  miniapp:
    appid: wx你的AppID
    secret: 你的AppSecret
```
