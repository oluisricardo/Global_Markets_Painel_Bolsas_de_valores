import { useCallback, useEffect, useState } from 'react';
import { addFavorite, fetchFavorites, getDeviceKey, removeFavorite } from '../lib/supabase';

export function useFavorites() {
  const [deviceKey] = useState(() => getDeviceKey());
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchFavorites(deviceKey)
      .then((symbols) => {
        if (!cancelled) setFavorites(new Set(symbols));
      })
      .catch(() => {
        if (!cancelled) setError('Não foi possível carregar os favoritos.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [deviceKey]);

  const toggle = useCallback(
    (symbol: string) => {
      const isFav = favorites.has(symbol);
      setFavorites((prev) => {
        const next = new Set(prev);
        if (isFav) next.delete(symbol);
        else next.add(symbol);
        return next;
      });
      const fn = isFav ? removeFavorite : addFavorite;
      fn(deviceKey, symbol).catch(() => {
        setError('Falha ao sincronizar favorito.');
        setFavorites((prev) => {
          const next = new Set(prev);
          if (isFav) next.add(symbol);
          else next.delete(symbol);
          return next;
        });
      });
    },
    [favorites, deviceKey]
  );

  return { favorites, toggle, loading, error };
}
