import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import * as dbx from './src/databrics.js';

const app = express();
const port = process.env.PORT || 3000;

const __dirname = path.dirname(fileURLToPath(import.meta.url));
app.use('/static', express.static(path.join(__dirname, 'static')));

// Serve chart page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'static/index.html'));
});

// Serve mock time-series data
app.get('/data', async (req, res) => {
  const now = Date.now();
  const data = await dbx.executeStatement(`
    SELECT left(cast(dateTime AS DATE), 10) AS date
    , sum(totalPrice) AS sales
    FROM samples.bakehouse.sales_transactions
    GROUP BY cast(dateTime AS DATE)
    ORDER BY date LIMIT 30`);
  res.json(data);
});

app.listen(port, () => {
  console.log(`🚀 App running at http://localhost:${port}`);
});
