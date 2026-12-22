import { useEffect, useState } from 'react';

export function useNow(intervalMs = 1000): Date {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);
  return now;
}

/** Fake live price simulation with seeded volatility — real-time look without an API. */
export function useLivePrices(symbols: string[], seed: number): Map<string, { price: number; changePct: number }> {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 2000);
    return () => clearInterval(id);
  }, []);

  const map = new Map<string, { price: number; changePct: number }>();
  for (const symbol of symbols) {
    let h = seed;
    for (let i = 0; i < symbol.length; i++) {
      h = ((h << 5) - h + symbol.charCodeAt(i)) | 0;
    }
    const basePrice = 20 + Math.abs(h % 4800) / 1.02;
    const baseChange = ((h % 700) - 350) / 100;
    const jitter = Math.sin(tick * 0.7 + Math.abs(h) % 100) * 0.15;
    map.set(symbol, {
      price: basePrice * (1 + jitter / 100),
      changePct: baseChange + jitter,
    });
  }
  return map;
}
