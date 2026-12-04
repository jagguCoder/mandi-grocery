import axios from 'axios';
import MandiPrice from '../models/MandiPrice.js';

const BASE_URL = 'https://api.data.gov.in/resource';

export async function fetchAndUpsertMandiPrices() {
  const resourceId = process.env.AGMARKNET_RESOURCE_ID;
  const apiKey = process.env.AGMARKNET_API_KEY;
  const state = process.env.DEFAULT_STATE || 'Karnataka';

  if (!resourceId || !apiKey) {
    console.warn('[agmarknet] Missing API key or Resource ID in env');
    return { fetched: 0, upserted: 0 };
  }

  try {
    console.log(`[agmarknet] Fetching prices for ${state}...`);
    const response = await axios.get(`${BASE_URL}/${resourceId}`, {
      params: {
        'api-key': apiKey,
        format: 'json',
        limit: 500,
        'filters[state]': state,
      },
      timeout: 10000,
    });

    const records = response.data?.records || [];
    if (!records.length) {
      console.log('[agmarknet] No records found in response');
      return { fetched: 0, upserted: 0 };
    }

    const bulkOps = records.map((r) => {
      const modalPrice = Number(r.modal_price) || 0;
      const minPrice = Number(r.min_price) || 0;
      const maxPrice = Number(r.max_price) || 0;

      return {
        updateOne: {
          filter: {
            commodity: r.commodity,
            state: r.state,
            district: r.district,
            arrivalDate: r.arrival_date,
          },
          update: {
            $set: {
              market: r.market,
              variety: r.variety,
              grade: r.grade,
              modalPricePaise: modalPrice,
              minPricePaise: minPrice,
              maxPricePaise: maxPrice,
              fetchedAt: new Date(),
            },
          },
          upsert: true,
        },
      };
    });

    const result = await MandiPrice.bulkWrite(bulkOps);
    console.log(`[agmarknet] Fetched ${records.length}, Upserted ${result.upsertedCount}, Modified ${result.modifiedCount}`);
    return { fetched: records.length, upserted: result.upsertedCount };
  } catch (err) {
    console.error('[agmarknet] Fetch failed:', err.message);
    throw err;
  }
}