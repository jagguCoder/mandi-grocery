import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { createServer } from 'http';
import { Server } from 'socket.io';
import { connectDB } from './config/db.js';
import { startMandiCron } from './jobs/mandiCron.js';
import { errorHandler } from './middleware/error.js';
import productRoutes from './routes/product.routes.js';
import mandiRoutes from './routes/mandi.routes.js';
import orderRoutes from './routes/order.routes.js';
import adminRoutes from './routes/admin.routes.js';

const app = express();
const httpServer = createServer(app);

const allowed = [process.env.CLIENT_URL, process.env.ADMIN_URL].filter(Boolean);

const io = new Server(httpServer, {
  cors: { origin: allowed, credentials: true },
});

app.use(cors({ origin: true, credentials: true }));

app.use((req, res, next) => {
  console.log(`[req] ${req.method} ${req.url}`);
  next();
});

app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (_req, res) => res.json({ ok: true, ts: Date.now() }));

app.use('/api/products', productRoutes);
app.use('/api/mandi', mandiRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/admin', adminRoutes);

app.use(errorHandler);

io.on('connection', (socket) => {
  socket.on('order:subscribe', (id) => socket.join(`order:${id}`));
  socket.on('order:unsubscribe', (id) => socket.leave(`order:${id}`));
});

const PORT = process.env.PORT || 5000;

(async () => {
  try {
    await connectDB();
    startMandiCron(io);
    httpServer.listen(PORT, () => console.log(`[server] listening on :${PORT}`));
  } catch (err) {
    console.error('[server] fatal:', err.message);
    process.exit(1);
  }
})();

export { io };