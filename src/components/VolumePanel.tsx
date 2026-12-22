import { useMemo, useState } from 'react';
import { Search, Star, TrendingUp, TrendingDown, ArrowUpDown } from 'lucide-react';
import { ASSETS, ASSET_CLASSES, AssetClass, AssetDef } from '../data/assets';
import { EXCHANGES } from '../data/exchanges';
import { computeExchangeState } from '../lib/marketStatus';
import { STATUS_META } from '../hooks/useExchanges';
import { useLivePrices } from '../hooks/useLive';

interface Props {
  favorites: Set<string>;
  onToggleFavorite: (symbol: string) => void;
  onlyFavorites: boolean;
}

type SortKey = 'volume' | 'change' | 'name';

export function fmtVolume(usd: number): string {
  if (usd >= 1_000_000_000_000) return `$${(usd / 1_000_000_000_000).toFixed(2)} tri`;
  if (usd >= 1_000_000_000) return `$${(usd / 1_000_000_000).toFixed(1)} bi`;
  if (usd >= 1_000_000) return `$${(usd / 1_000_000).toFixed(1)} mi`;
  if (usd >= 1_000) return `$${(usd / 1_000).toFixed(1)} mil`;
  return `$${usd}`;
}

export function VolumePanel({ favorites, onToggleFavorite, onlyFavorites }: Props) {
  const [query, setQuery] = useState('');
  const [classFilter, setClassFilter] = useState<'todas' | AssetClass>('todas');
  const [sortKey, setSortKey] = useState<SortKey>('volume');
  const [sortAsc, setSortAsc] = useState(false);

  const priceMap = useLivePrices(
    ASSETS.map((a) => a.symbol),
    42
  );

  const exchangeStateMap = useMemo(() => {
    const map = new Map<string, ReturnType<typeof computeExchangeState>>();
    for (const ex of EXCHANGES) map.set(ex.id, computeExchangeState(ex, new Date()));
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const rows = ASSETS.filter((a) => {
      if (onlyFavorites && !favorites.has(a.symbol)) return false;
      if (classFilter !== 'todas' && a.assetClass !== classFilter) return false;
      if (q) {
        const hay = `${a.symbol} ${a.name}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    rows.sort((a, b) => {
      let cmp = 0;
      if (sortKey === 'volume') cmp = a.avgDailyVolumeUSD - b.avgDailyVolumeUSD;
      else if (sortKey === 'change')
        cmp = (priceMap.get(a.symbol)?.changePct ?? 0) - (priceMap.get(b.symbol)?.changePct ?? 0);
      else cmp = a.name.localeCompare(b.name, 'pt-BR');
      return sortAsc ? cmp : -cmp;
    });
    return rows;
  }, [query, classFilter, sortKey, sortAsc, onlyFavorites, favorites, priceMap]);

  const totalVolume = filtered.reduce((acc, a) => acc + a.avgDailyVolumeUSD, 0);
  const maxVolume = Math.max(...filtered.map((a) => a.avgDailyVolumeUSD), 1);

  const toggleSort = (k: SortKey) => {
    if (sortKey === k) setSortAsc((v) => !v);
    else {
      setSortKey(k);
      setSortAsc(k === 'name');
    }
  };

  return (
    <div className="space-y-6">
      {/* Resumo */}
      <div className="rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-5 shadow-sm">
        <p className="text-sm font-medium text-emerald-50">Volume financeiro estimado (dia)</p>
        <p className="text-3xl font-bold mt-1">{fmtVolume(totalVolume)}</p>
        <p className="text-xs text-emerald-100 mt-1">
          {filtered.length} ativos {onlyFavorites ? 'favoritados' : 'listados'} · valores aproximados
        </p>
      </div>

      {/* Filtros */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar ativo (ex: PETR4, ouro, EURUSD)..."
            className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 shadow-sm"
          />
        </div>
        <select
          value={classFilter}
          onChange={(e) => setClassFilter(e.target.value as 'todas' | AssetClass)}
          className="px-3 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 shadow-sm"
        >
          <option value="todas">Todas as classes</option>
          {ASSET_CLASSES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <div className="flex gap-1.5 p-1 rounded-xl bg-slate-100">
          <button
            onClick={() => toggleSort('volume')}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-1 ${
              sortKey === 'volume' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'
            }`}
          >
            <ArrowUpDown className="h-3.5 w-3.5" />
            Volume
          </button>
          <button
            onClick={() => toggleSort('change')}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              sortKey === 'change' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'
            }`}
          >
            Variação
          </button>
          <button
            onClick={() => toggleSort('name')}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              sortKey === 'name' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'
            }`}
          >
            Nome
          </button>
        </div>
      </div>

      {/* Tabela */}
      <div className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 text-left text-xs text-slate-500 uppercase tracking-wide">
                <th className="px-4 py-3 font-medium">Ativo</th>
                <th className="px-4 py-3 font-medium hidden md:table-cell">Classe</th>
                <th className="px-4 py-3 font-medium hidden lg:table-cell">Bolsa / Mercado</th>
                <th className="px-4 py-3 font-medium text-right">Preço</th>
                <th className="px-4 py-3 font-medium text-right">Variação</th>
                <th className="px-4 py-3 font-medium text-right">Volume diário</th>
                <th className="px-4 py-3 font-medium text-center hidden sm:table-cell">Status</th>
                <th className="px-2 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((asset) => {
                const price = priceMap.get(asset.symbol);
                const changePct = price?.changePct ?? 0;
                const up = changePct >= 0;
                const ex = exchangeStateMap.get(asset.exchangeId);
                const meta = ex ? STATUS_META[ex.status] : null;
                const exchangeDef = EXCHANGES.find((e) => e.id === asset.exchangeId);
                const barWidth = Math.max(2, (asset.avgDailyVolumeUSD / maxVolume) * 100);

                return (
                  <tr key={asset.symbol} className="hover:bg-slate-50/70 transition-colors">
                    <td className="px-4 py-3">
                      <p className="font-semibold text-slate-900">{asset.symbol}</p>
                      <p className="text-xs text-slate-500">{asset.name}</p>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell">
                      <span className="text-xs font-medium px-2 py-1 rounded-full bg-slate-100 text-slate-600">
                        {asset.assetClass}
                      </span>
                    </td>
                    <td className="px-4 py-3 hidden lg:table-cell text-slate-600 text-xs">
                      {exchangeDef ? `${exchangeDef.flag} ${exchangeDef.name}` : '—'}
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums font-medium text-slate-800">
                      {price ? price.price.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '—'}
                    </td>
                    <td className={`px-4 py-3 text-right tabular-nums font-medium ${up ? 'text-emerald-600' : 'text-rose-600'}`}>
                      <span className="inline-flex items-center gap-1 justify-end">
                        {up ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
                        {up ? '+' : ''}
                        {changePct.toFixed(2)}%
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <div className="hidden xl:block h-1.5 w-24 rounded-full bg-slate-100 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500"
                            style={{ width: `${barWidth}%` }}
                          />
                        </div>
                        <span className="tabular-nums font-medium text-slate-800 whitespace-nowrap">
                          {fmtVolume(asset.avgDailyVolumeUSD)}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-center hidden sm:table-cell">
                      {meta && (
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${meta.badge}`}>
                          {meta.label}
                        </span>
                      )}
                    </td>
                    <td className="px-2 py-3">
                      <button
                        onClick={() => onToggleFavorite(asset.symbol)}
                        aria-label={favorites.has(asset.symbol) ? 'Remover dos favoritos' : 'Favoritar ativo'}
                        className="p-1.5 rounded-lg hover:bg-amber-50 transition-colors"
                      >
                        <Star
                          className={`h-4 w-4 transition-colors ${
                            favorites.has(asset.symbol)
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-slate-300 hover:text-amber-300'
                          }`}
                        />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-slate-500">
            <p className="text-sm">Nenhum ativo encontrado com esses filtros.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export type { AssetDef };
