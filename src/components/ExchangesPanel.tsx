import { useMemo, useState } from 'react';
import { Globe2, Search, Star, Clock, CalendarDays } from 'lucide-react';
import { EXCHANGES } from '../data/exchanges';
import { computeExchangeState } from '../lib/marketStatus';
import { STATUS_META, sessionLabel, nextHolidays } from '../hooks/useExchanges';
import { useLivePrices } from '../hooks/useLive';

interface Props {
  nowUtc: Date;
  favorites: Set<string>;
  onToggleFavorite: (symbol: string) => void;
  onlyFavorites: boolean;
}

type StatusFilter = 'todos' | 'abertos' | 'fechados' | 'regiao';

const REGIONS = Array.from(new Set(EXCHANGES.map((e) => e.country))).sort((a, b) =>
  a.localeCompare(b, 'pt-BR')
);

export function ExchangesPanel({ nowUtc, favorites, onToggleFavorite, onlyFavorites }: Props) {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('todos');
  const [region, setRegion] = useState('todas');
  const states = useMemo(
    () => EXCHANGES.map((ex) => computeExchangeState(ex, nowUtc)),
    [nowUtc]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return states.filter((st) => {
      const ex = st.exchange;
      if (onlyFavorites && !favorites.has(ex.id)) return false;
      if (region !== 'todas' && ex.country !== region) return false;
      if (statusFilter === 'abertos' && st.status !== 'open') return false;
      if (statusFilter === 'fechados' && !(st.status === 'closed' || st.status === 'weekend' || st.status === 'holiday')) return false;
      if (q) {
        const haystack = `${ex.name} ${ex.country} ${ex.city} ${ex.currency} ${ex.id}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [states, query, statusFilter, region, onlyFavorites, favorites]);

  const openCount = states.filter((s) => s.status === 'open').length;

  return (
    <div className="space-y-6">
      {/* Resumo topo */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <SummaryCard label="Bolsas monitoradas" value={String(EXCHANGES.length)} tone="slate" />
        <SummaryCard label="Abertas agora" value={String(openCount)} tone="emerald" />
        <SummaryCard
          label="Fechadas agora"
          value={String(states.filter((s) => s.status !== 'open').length)}
          tone="rose"
        />
        <SummaryCard label="Seus favoritos" value={String(favorites.size)} tone="amber" />
      </div>

      {/* Filtros */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar bolsa, país ou cidade..."
            className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 shadow-sm"
          />
        </div>
        <div className="flex gap-1.5 p-1 rounded-xl bg-slate-100">
          {(['todos', 'abertos', 'fechados'] as StatusFilter[]).map((f) => (
            <button
              key={f}
              onClick={() => setStatusFilter(f)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                statusFilter === f
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {f === 'todos' ? 'Todas' : f === 'abertos' ? 'Abertas' : 'Fechadas'}
            </button>
          ))}
        </div>
        <select
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          className="px-3 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 shadow-sm"
        >
          <option value="todas">Todos os países</option>
          {REGIONS.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-slate-500">
          <Globe2 className="h-10 w-10 mx-auto mb-3 text-slate-300" />
          <p className="text-sm">Nenhuma bolsa encontrada com esses filtros.</p>
        </div>
      )}

      {/* Grid de bolsas */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((st) => (
          <ExchangeCard
            key={st.exchange.id}
            st={st}
            isFavorite={favorites.has(st.exchange.id)}
            onToggleFavorite={onToggleFavorite}
          />
        ))}
      </div>
    </div>
  );
}

function SummaryCard({ label, value, tone }: { label: string; value: string; tone: string }) {
  const tones: Record<string, string> = {
    slate: 'text-slate-900',
    emerald: 'text-emerald-600',
    rose: 'text-rose-600',
    amber: 'text-amber-600',
  };
  return (
    <div className="rounded-2xl bg-white border border-slate-200 shadow-sm p-4">
      <p className="text-xs font-medium text-slate-500">{label}</p>
      <p className={`text-2xl font-bold mt-1 ${tones[tone]}`}>{value}</p>
    </div>
  );
}

function ExchangeCard({
  st,
  isFavorite,
  onToggleFavorite,
}: {
  st: ReturnType<typeof computeExchangeState>;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
}) {
  const ex = st.exchange;
  const meta = STATUS_META[st.status];
  const holidays = nextHolidays(ex, 2);
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className="rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow overflow-hidden">
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-start gap-3 min-w-0">
            <span className="text-2xl leading-none mt-0.5">{ex.flag}</span>
            <div className="min-w-0">
              <h3 className="font-semibold text-slate-900 text-sm truncate">{ex.name}</h3>
              <p className="text-xs text-slate-500">
                {ex.city} · {ex.country}
              </p>
            </div>
          </div>
          <button
            onClick={() => onToggleFavorite(ex.id)}
            aria-label={isFavorite ? 'Remover dos favoritos' : 'Favoritar bolsa'}
            className="shrink-0 p-1.5 rounded-lg hover:bg-amber-50 transition-colors"
          >
            <Star
              className={`h-5 w-5 transition-colors ${
                isFavorite ? 'fill-amber-400 text-amber-400' : 'text-slate-300 hover:text-amber-300'
              }`}
            />
          </button>
        </div>

        <div className="flex items-center gap-2 mt-3">
          <span className={`relative flex h-2.5 w-2.5`}>
            {st.status === 'open' && (
              <span className={`absolute inline-flex h-full w-full rounded-full ${meta.dot} opacity-60 animate-ping`} />
            )}
            <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${meta.dot}`} />
          </span>
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${meta.badge}`}>
            {meta.label}
          </span>
          {st.nextEventLabel && (
            <span className="text-xs text-slate-500 flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {st.nextEventLabel}
            </span>
          )}
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
          <div className="rounded-lg bg-slate-50 px-3 py-2">
            <p className="text-slate-500">Horário local</p>
            <p className="font-semibold text-slate-800 tabular-nums">
              {st.localNow.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
            </p>
          </div>
          <div className="rounded-lg bg-slate-50 px-3 py-2">
            <p className="text-slate-500">Pregão regular</p>
            <p className="font-semibold text-slate-800 tabular-nums">{sessionLabel(ex)}</p>
          </div>
        </div>

        {ex.pre && (
          <p className="mt-2 text-xs text-slate-500">
            Pré {ex.pre.open} · Pós {ex.post ? ex.post.close : '—'}
          </p>
        )}

        {st.todayHolidayName && (
          <p className="mt-2 flex items-center gap-1.5 text-xs text-violet-600 font-medium">
            <CalendarDays className="h-3.5 w-3.5" />
            Feriado hoje: {st.todayHolidayName}
          </p>
        )}

        <button
          onClick={() => setShowDetails((v) => !v)}
          className="mt-3 text-xs font-medium text-emerald-700 hover:text-emerald-800"
        >
          {showDetails ? 'Ocultar detalhes' : 'Ver detalhes'}
        </button>

        {showDetails && (
          <div className="mt-2 rounded-xl bg-slate-50 p-3 text-xs space-y-2">
            <p className="text-slate-600">
              <span className="font-medium text-slate-800">Fuso:</span> {ex.timezone}
            </p>
            <p className="text-slate-600">
              <span className="font-medium text-slate-800">Moeda:</span> {ex.currency}
            </p>
            <div>
              <p className="font-medium text-slate-800 mb-1">Próximos feriados:</p>
              <ul className="space-y-0.5 text-slate-600">
                {holidays.map((h) => (
                  <li key={h.name + h.date}>
                    {h.date} — {h.name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
