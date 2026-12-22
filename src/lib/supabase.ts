import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL as string;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

const STORAGE_KEY = 'market-panel-device-key';

export function getDeviceKey(): string {
  let key = localStorage.getItem(STORAGE_KEY);
  if (!key) {
    key = crypto.randomUUID();
    localStorage.setItem(STORAGE_KEY, key);
  }
  return key;
}

export const supabase = createClient(url, anonKey, {
  global: {
    headers: {
      'x-device-key': getDeviceKey(),
    },
  },
});

export async function fetchFavorites(deviceKey: string): Promise<string[]> {
  const { data, error } = await supabase
    .from('favorites')
    .select('symbol')
    .eq('device_key', deviceKey);
  if (error) throw error;
  return data.map((r: { symbol: string }) => r.symbol);
}

export async function addFavorite(deviceKey: string, symbol: string): Promise<void> {
  const { error } = await supabase
    .from('favorites')
    .insert({ device_key: deviceKey, symbol });
  if (error && error.code !== '23505') throw error; // unique violation = already favorited
}

export async function removeFavorite(deviceKey: string, symbol: string): Promise<void> {
  const { error } = await supabase
    .from('favorites')
    .delete()
    .eq('device_key', deviceKey)
    .eq('symbol', symbol);
  if (error) throw error;
}
