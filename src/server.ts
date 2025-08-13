import express from 'express';
import bodyParser from 'body-parser';
import { handleWebhook } from './webhookHandler';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());

app.post('/webhook', (req, res) => {
  handleWebhook(req.body); // 只傳 body
  res.status(200).send('Webhook received');
});

app.get('/status', (req, res) => {
  res.send('Server is running');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
