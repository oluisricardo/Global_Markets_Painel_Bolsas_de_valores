import { ExchangeDef, isHoliday } from '../data/exchanges';

export type MarketStatus = 'open' | 'closed' | 'pre' | 'post' | 'holiday' | 'weekend';

export interface ExchangeState {
  exchange: ExchangeDef;
  status: MarketStatus;
  /** Local time at the exchange (Date object). */
  localNow: Date;
  /** Minutes until next session opens (if closed/pre), or until close (if open). */
  minutesUntil: number | null;
  /** Next event label, e.g. "Abre em 2h 15min" or "Fecha em 5h 30min". */
  nextEventLabel: string | null;
  nextEventAt: Date | null;
  /** Session currently trading, if open. */
  activeSessionIndex: number | null;
  /** Local date string for holiday lookup. */
  todayHolidayName: string | null;
}

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

function fmtDuration(mins: number): string {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h > 0 && m > 0) return `${h}h ${m}min`;
  if (h > 0) return `${h}h`;
  return `${m}min`;
}

export function computeExchangeState(ex: ExchangeDef, nowUtc: Date): ExchangeState {
  const localNow = new Date(nowUtc.toLocaleString('en-US', { timeZone: ex.timezone }));
  const weekday = localNow.getDay();
  const holiday = isHoliday(ex, localNow);
  const curMinutes = localNow.getHours() * 60 + localNow.getMinutes() + localNow.getSeconds() / 60;

  const isOpenToday = ex.weekdays.includes(weekday) && !holiday;

  // Find active / next session
  let activeSessionIndex: number | null = null;
  let nextOpenMinutes: number | null = null;
  let nextOpenDayOffset = 0;

  if (isOpenToday) {
    for (let i = 0; i < ex.sessions.length; i++) {
      const s = ex.sessions[i];
      const openM = toMinutes(s.open);
      const closeM = toMinutes(s.close);
      if (curMinutes >= openM && curMinutes < closeM) {
        activeSessionIndex = i;
        break;
      }
      if (curMinutes < openM && nextOpenMinutes === null) {
        nextOpenMinutes = openM;
        nextOpenDayOffset = 0;
      }
    }
    // pre-market
    if (ex.pre && activeSessionIndex === null) {
      const pOpen = toMinutes(ex.pre.open);
      const pClose = toMinutes(ex.pre.close);
      if (curMinutes >= pOpen && curMinutes < pClose) {
        // pre-market: find the next regular session open today
        for (const s of ex.sessions) {
          if (toMinutes(s.open) > curMinutes) {
            nextOpenMinutes = toMinutes(s.open);
            nextOpenDayOffset = 0;
            break;
          }
        }
      }
    }
  }

  // If not open now, find next trading day open
  if (activeSessionIndex === null && nextOpenMinutes === null) {
    for (let dayOffset = isOpenToday ? 1 : 0; dayOffset <= 7; dayOffset++) {
      const probe = new Date(localNow);
      probe.setDate(probe.getDate() + dayOffset);
      if (!ex.weekdays.includes(probe.getDay())) continue;
      const probeHoliday = isHoliday(ex, probe);
      if (probeHoliday) continue;
      nextOpenMinutes = toMinutes(ex.sessions[0].open);
      nextOpenDayOffset = dayOffset;
      break;
    }
  }

  let status: MarketStatus;
  let minutesUntil: number | null = null;
  let nextEventLabel: string | null = null;
  let nextEventAt: Date | null = null;

  if (activeSessionIndex !== null) {
    status = 'open';
    const closeM = toMinutes(ex.sessions[activeSessionIndex].close);
    minutesUntil = Math.max(0, Math.round(closeM - curMinutes));
    nextEventLabel = `Fecha em ${fmtDuration(minutesUntil)}`;
    nextEventAt = new Date(localNow);
    nextEventAt.setHours(Math.floor(closeM / 60), closeM % 60, 0, 0);
  } else if (isOpenToday && nextOpenMinutes !== null && nextOpenDayOffset === 0) {
    // same-day next open → check if within pre-market or just closed
    const lastClose = toMinutes(ex.sessions[ex.sessions.length - 1].close);
    let inPre = false;
    let inPost = false;
    if (ex.pre && curMinutes >= toMinutes(ex.pre.open) && curMinutes < toMinutes(ex.pre.close)) inPre = true;
    if (ex.post && curMinutes >= toMinutes(ex.post.open) && curMinutes < toMinutes(ex.post.close)) inPost = true;

    if (inPre) {
      status = 'pre';
      minutesUntil = Math.max(0, Math.round(nextOpenMinutes - curMinutes));
      nextEventLabel = `Pré-mercado · abre em ${fmtDuration(minutesUntil)}`;
    } else if (inPost) {
      status = 'post';
      minutesUntil = Math.max(0, Math.round(nextOpenMinutes - curMinutes));
      nextEventLabel = `Pós-mercado · reabre em ${fmtDuration(minutesUntil)}`;
    } else if (curMinutes < toMinutes(ex.sessions[0].open)) {
      status = 'closed';
      minutesUntil = Math.max(0, Math.round(nextOpenMinutes - curMinutes));
      nextEventLabel = `Abre em ${fmtDuration(minutesUntil)}`;
    } else if (curMinutes >= lastClose && ex.post) {
      status = 'post';
      minutesUntil = Math.max(0, Math.round(toMinutes(ex.post.close) - curMinutes));
      nextEventLabel = `Pós-mercado · encerra em ${fmtDuration(minutesUntil)}`;
    } else {
      // between sessions (e.g. lunch break) or after close
      const isBetween = ex.sessions.some((s, i) =>
        i < ex.sessions.length - 1 &&
        curMinutes >= toMinutes(s.close) &&
        curMinutes < toMinutes(ex.sessions[i + 1].open)
      );
      if (isBetween) {
        status = 'open';
        minutesUntil = Math.max(0, Math.round(nextOpenMinutes - curMinutes));
        nextEventLabel = `Pausa · reabre em ${fmtDuration(minutesUntil)}`;
      } else {
        status = 'closed';
        minutesUntil = Math.round(nextOpenMinutes + 24 * 60 * nextOpenDayOffset - curMinutes);
        nextEventLabel = `Abre em ${fmtDuration(minutesUntil)}`;
      }
    }
  } else {
    status = holiday ? 'holiday' : 'weekend';
    minutesUntil = nextOpenMinutes !== null
      ? Math.round(nextOpenMinutes + 24 * 60 * nextOpenDayOffset - curMinutes)
      : null;
    nextEventLabel = minutesUntil !== null ? `Abre em ${fmtDuration(minutesUntil)}` : null;
    if (nextOpenMinutes !== null) {
      nextEventAt = new Date(localNow);
      nextEventAt.setDate(nextEventAt.getDate() + nextOpenDayOffset);
      nextEventAt.setHours(Math.floor(nextOpenMinutes / 60), nextOpenMinutes % 60, 0, 0);
    }
  }

  if (nextEventAt && nextOpenMinutes !== null && nextOpenDayOffset > 0 && status !== 'open') {
    nextEventAt = new Date(localNow);
    nextEventAt.setDate(nextEventAt.getDate() + nextOpenDayOffset);
    nextEventAt.setHours(Math.floor(nextOpenMinutes / 60), nextOpenMinutes % 60, 0, 0);
  } else if (status === 'closed' && nextOpenMinutes !== null && nextEventAt === null) {
    nextEventAt = new Date(localNow);
    nextEventAt.setDate(nextEventAt.getDate() + nextOpenDayOffset);
    nextEventAt.setHours(Math.floor(nextOpenMinutes / 60), nextOpenMinutes % 60, 0, 0);
  }

  return {
    exchange: ex,
    status,
    localNow,
    minutesUntil,
    nextEventLabel,
    nextEventAt,
    activeSessionIndex,
    todayHolidayName: holiday ? ex.holidays.find((h) => h.date ===
      `${String(localNow.getMonth() + 1).padStart(2, '0')}-${String(localNow.getDate()).padStart(2, '0')}`)?.name ?? null : null,
  };
}
