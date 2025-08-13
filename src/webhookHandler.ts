export interface WebhookPayload {
  id: string;
  email: string;
  created_at: string;
  updated_at: string;
  // Add other relevant properties based on the Shopify webhook documentation
}

export function handleWebhook(body: any) {
  // 只處理 body
  console.log('Received webhook body:', body);
  // 這裡可以加上你要的檢查或處理邏輯
}
