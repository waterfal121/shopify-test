# Shopify Webhook Test Server

本專案是一個用於測試 Shopify Webhook 的 Express 伺服器，支援 TypeScript。

## 功能

- 接收 Shopify Webhook POST 請求
- 只處理 webhook 的 body 資料
- 提供 `/status` 路由檢查伺服器狀態

## 安裝

1. 安裝依賴套件：

   ```bash
   npm install
   ```

2. 建立 `.env` 檔案，範例內容：
   ```
   PORT=3000
   SHOPIFY_WEBHOOK_SECRET=your_webhook_secret
   ```

## 啟動伺服器

```bash
npm start
```

或

```bash
npx ts-node src/server.ts
```

## 路由說明

- `POST /webhook`  
  接收 Shopify webhook，僅處理 body 資料。

- `GET /status`  
  檢查伺服器是否運作正常。
