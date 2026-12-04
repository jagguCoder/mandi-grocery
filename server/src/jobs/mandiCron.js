import cron from 'node-cron';
import { fetchAndUpsertMandiPrices } from '../services/agmarknet.js';

export function startMandiCron(io) {
  const schedule = process.env.AGMARKNET_POLL_CRON || '0 */4 * * *';
  console.log(`[cron] Mandi price sync scheduled: ${schedule}`);

  cron.schedule(schedule, async () => {
    try {
      const result = await fetchAndUpsertMandiPrices();
      if (io) {
        io.emit('mandi:updated', result);
      }
    } catch (err) {
      console.error('[cron] Mandi sync failed:', err.message);
    }
  });

  // Run once immediately on startup
  fetchAndUpsertMandiPrices().catch((err) =>
    console.error('[cron] Initial mandi fetch failed:', err.message)
  );
}