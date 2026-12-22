import { useMemo } from 'react';
import { EXCHANGES, ExchangeDef, nextHolidays } from '../data/exchanges';
import { computeExchangeState, ExchangeState, MarketStatus } from '../lib/marketStatus';

export const STATUS_META: Record<MarketStatus, { label: string; dot: string; badge: string }> = {
  open: { label: 'Aberto', dot: 'bg-emerald-500', badge: 'bg-emerald-500/15 text-emerald-600' },
  closed: { label: 'Fechado', dot: 'bg-rose-500', badge: 'bg-rose-500/15 text-rose-600' },
  pre: { label: 'Pré-mercado', dot: 'bg-amber-500', badge: 'bg-amber-500/15 text-amber-600' },
  post: { label: 'Pós-mercado', dot: 'bg-sky-500', badge: 'bg-sky-500/15 text-sky-600' },
  holiday: { label: 'Feriado', dot: 'bg-violet-500', badge: 'bg-violet-500/15 text-violet-600' },
  weekend: { label: 'Fim de semana', dot: 'bg-slate-400', badge: 'bg-slate-400/15 text-slate-600' },
};

export function sessionLabel(ex: ExchangeDef): string {
  return ex.sessions.map((s) => `${s.open}–${s.close}`).join(' e ');
}

export function useExchangeStates(nowUtc: Date): ExchangeState[] {
  // Recompute every call — cheap (60 exchanges); parent passes a `now` that ticks each second.
  return useMemo(() => EXCHANGES.map((ex) => computeExchangeState(ex, nowUtc)), [nowUtc]);
}

export { nextHolidays };
