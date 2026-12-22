import { useState } from 'react';
import { Building2, BarChart3, Star, RefreshCw, Globe2 } from 'lucide-react';
import { ExchangesPanel } from './components/ExchangesPanel';
import { VolumePanel } from './components/VolumePanel';
import { useNow } from './hooks/useLive';
import { useFavorites } from './hooks/useFavorites';
import { EXCHANGES } from './data/exchanges';
import { computeExchangeState } from './lib/marketStatus';

type Tab = 'exchanges' | 'volume' | 'favorites';

function App() {
  const now = useNow(1000);
  const [tab, setTab] = useState<Tab>('exchanges');
  const [onlyFavExchanges, setOnlyFavExchanges] = useState(false);
  const [onlyFavAssets, setOnlyFavAssets] = useState(false);
  const { favorites, toggle, loading, error } = useFavorites();

  const states = EXCHANGES.map((ex) => computeExchangeState(ex, now));
  const openCount = states.filter((s) => s.status === 'open').length;

  const tabs: Array<{ id: Tab; label: string; icon: typeof Building2 }> = [
    { id: 'exchanges', label: 'Bolsas do Mundo', icon: Building2 },
    { id: 'volume', label: 'Volume por Ativo', icon: BarChart3 },
    { id: 'favorites', label: 'Favoritos', icon: Star },
  ];

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-white/85 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-600 flex items-center justify-center shadow-sm">
                <Globe2 className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-slate-900 leading-tight">
                  Global Markets — Painel de Bolsas
                </h1>
                <p className="text-xs text-slate-500">
                  Horários de abertura, fechamento e funcionamento em tempo real
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-xs text-slate-500">Seu horário</p>
                <p className="text-sm font-semibold text-slate-900 tabular-nums">
                  {now.toLocaleTimeString('pt-BR')}
                </p>
              </div>
              <div className="flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-60 animate-ping" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                </span>
                <span className="text-xs font-semibold text-emerald-700">
                  {openCount} bolsas abertas
                </span>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <nav className="flex gap-1 mt-4 -mb-px overflow-x-auto">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                  tab === t.id
                    ? 'border-emerald-600 text-emerald-700'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                <t.icon className="h-4 w-4" />
                {t.label}
                {t.id === 'favorites' && favorites.size > 0 && (
                  <span className="ml-1 text-xs font-semibold rounded-full bg-amber-100 text-amber-700 px-1.5 py-0.5">
                    {favorites.size}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {error && (
          <div className="mb-4 rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-sm text-rose-700">
            {error}
          </div>
        )}
        {loading && (
          <div className="mb-4 flex items-center gap-2 text-sm text-slate-500">
            <RefreshCw className="h-4 w-4 animate-spin" />
            Carregando favoritos...
          </div>
        )}

        {tab === 'exchanges' && (
          <section>
            <div className="mb-4">
              <ToggleChip
                active={onlyFavExchanges}
                onClick={() => setOnlyFavExchanges((v) => !v)}
                label="Somente favoritos"
                icon={<Star className={`h-4 w-4 ${onlyFavExchanges ? 'fill-amber-400 text-amber-400' : ''}`} />}
              />
            </div>
            <ExchangesPanel
              nowUtc={now}
              favorites={favorites}
              onToggleFavorite={toggle}
              onlyFavorites={onlyFavExchanges}
            />
          </section>
        )}

        {tab === 'volume' && (
          <section>
            <div className="mb-4">
              <ToggleChip
                active={onlyFavAssets}
                onClick={() => setOnlyFavAssets((v) => !v)}
                label="Somente favoritos"
                icon={<Star className={`h-4 w-4 ${onlyFavAssets ? 'fill-amber-400 text-amber-400' : ''}`} />}
              />
            </div>
            <VolumePanel
              favorites={favorites}
              onToggleFavorite={toggle}
              onlyFavorites={onlyFavAssets}
            />
          </section>
        )}

        {tab === 'favorites' && (
          <section className="space-y-6">
            <div className="rounded-2xl bg-white border border-slate-200 shadow-sm p-5">
              <h2 className="font-semibold text-slate-900 flex items-center gap-2">
                <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
                Acompanhe apenas os seus favoritos
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Toque na estrela de qualquer bolsa ou ativo para adicioná-lo aqui. Seus favoritos ficam
                salvos e sincronizados neste dispositivo.
              </p>
              {favorites.size === 0 && !loading && (
                <div className="mt-6 text-center py-10">
                  <Star className="h-10 w-10 mx-auto text-slate-200 mb-3" />
                  <p className="text-sm text-slate-500">
                    Você ainda não favoritou nada. Comece pela aba Bolsas do Mundo ou Volume por Ativo.
                  </p>
                  <button
                    onClick={() => setTab('exchanges')}
                    className="mt-4 px-4 py-2 rounded-xl bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700 transition-colors"
                  >
                    Explorar bolsas
                  </button>
                </div>
              )}
            </div>

            {favorites.size > 0 && (
              <div className="grid lg:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-semibold text-slate-700 mb-3">Bolsas favoritadas</h3>
                  <ExchangesPanel
                    nowUtc={now}
                    favorites={favorites}
                    onToggleFavorite={toggle}
                    onlyFavorites
                  />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-700 mb-3">Ativos favoritados</h3>
                  <VolumePanel favorites={favorites} onToggleFavorite={toggle} onlyFavorites />
                </div>
              </div>
            )}
          </section>
        )}
      </main>

      <footer className="max-w-7xl mx-auto px-4 sm:px-6 py-8 text-center text-xs text-slate-400">
        Horários de pregão baseados nos calendários oficiais de cada bolsa (2025–2026). Preços e volumes
        são indicativos, gerados em tempo real para demonstração.
      </footer>
    </div>
  );
}

function ToggleChip({
  active,
  onClick,
  label,
  icon,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium border transition-colors ${
        active
          ? 'bg-amber-50 border-amber-300 text-amber-700'
          : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
      }`}
    >
      {icon}
      {label}
    </button>
  );
}

export default App;
