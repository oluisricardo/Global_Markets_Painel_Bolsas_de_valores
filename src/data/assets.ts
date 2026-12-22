export type AssetClass = 'Ações' | 'Commodities' | 'Forex' | 'Índices' | 'Cripto' | 'Renda Fixa';

export interface AssetDef {
  symbol: string;
  name: string;
  assetClass: AssetClass;
  exchangeId: string;
  currency: string;
  /** Typical daily traded volume in USD (approximate, for ordering). */
  avgDailyVolumeUSD: number;
  contractUnit?: string;
}

export const ASSETS: AssetDef[] = [
  // ───────── Ações ─────────
  { symbol: 'AAPL', name: 'Apple Inc.', assetClass: 'Ações', exchangeId: 'nasdaq', currency: 'USD', avgDailyVolumeUSD: 9_000_000_000 },
  { symbol: 'MSFT', name: 'Microsoft Corp.', assetClass: 'Ações', exchangeId: 'nasdaq', currency: 'USD', avgDailyVolumeUSD: 7_500_000_000 },
  { symbol: 'NVDA', name: 'NVIDIA Corp.', assetClass: 'Ações', exchangeId: 'nasdaq', currency: 'USD', avgDailyVolumeUSD: 25_000_000_000 },
  { symbol: 'AMZN', name: 'Amazon.com Inc.', assetClass: 'Ações', exchangeId: 'nasdaq', currency: 'USD', avgDailyVolumeUSD: 8_000_000_000 },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', assetClass: 'Ações', exchangeId: 'nasdaq', currency: 'USD', avgDailyVolumeUSD: 5_500_000_000 },
  { symbol: 'META', name: 'Meta Platforms', assetClass: 'Ações', exchangeId: 'nasdaq', currency: 'USD', avgDailyVolumeUSD: 6_500_000_000 },
  { symbol: 'TSLA', name: 'Tesla Inc.', assetClass: 'Ações', exchangeId: 'nasdaq', currency: 'USD', avgDailyVolumeUSD: 18_000_000_000 },
  { symbol: 'JPM', name: 'JPMorgan Chase', assetClass: 'Ações', exchangeId: 'nyse', currency: 'USD', avgDailyVolumeUSD: 2_000_000_000 },
  { symbol: 'V', name: 'Visa Inc.', assetClass: 'Ações', exchangeId: 'nyse', currency: 'USD', avgDailyVolumeUSD: 1_300_000_000 },
  { symbol: 'XOM', name: 'Exxon Mobil', assetClass: 'Ações', exchangeId: 'nyse', currency: 'USD', avgDailyVolumeUSD: 1_700_000_000 },
  { symbol: 'WMT', name: 'Walmart Inc.', assetClass: 'Ações', exchangeId: 'nyse', currency: 'USD', avgDailyVolumeUSD: 1_000_000_000 },
  { symbol: 'KO', name: 'Coca-Cola Co.', assetClass: 'Ações', exchangeId: 'nyse', currency: 'USD', avgDailyVolumeUSD: 900_000_000 },
  { symbol: 'PETR4', name: 'Petrobras PN', assetClass: 'Ações', exchangeId: 'b3', currency: 'BRL', avgDailyVolumeUSD: 500_000_000 },
  { symbol: 'VALE3', name: 'Vale ON', assetClass: 'Ações', exchangeId: 'b3', currency: 'BRL', avgDailyVolumeUSD: 350_000_000 },
  { symbol: 'ITUB4', name: 'Itaú Unibanco PN', assetClass: 'Ações', exchangeId: 'b3', currency: 'BRL', avgDailyVolumeUSD: 250_000_000 },
  { symbol: 'BBAS3', name: 'Banco do Brasil ON', assetClass: 'Ações', exchangeId: 'b3', currency: 'BRL', avgDailyVolumeUSD: 200_000_000 },
  { symbol: 'BBDC4', name: 'Bradesco PN', assetClass: 'Ações', exchangeId: 'b3', currency: 'BRL', avgDailyVolumeUSD: 180_000_000 },
  { symbol: 'MGLU3', name: 'Magazine Luiza ON', assetClass: 'Ações', exchangeId: 'b3', currency: 'BRL', avgDailyVolumeUSD: 60_000_000 },
  { symbol: 'SHEL', name: 'Shell plc', assetClass: 'Ações', exchangeId: 'london', currency: 'GBP', avgDailyVolumeUSD: 800_000_000 },
  { symbol: 'AZN', name: 'AstraZeneca', assetClass: 'Ações', exchangeId: 'london', currency: 'GBP', avgDailyVolumeUSD: 400_000_000 },
  { symbol: 'HSBA', name: 'HSBC Holdings', assetClass: 'Ações', exchangeId: 'london', currency: 'GBP', avgDailyVolumeUSD: 350_000_000 },
  { symbol: 'SAP', name: 'SAP SE', assetClass: 'Ações', exchangeId: 'xetra', currency: 'EUR', avgDailyVolumeUSD: 400_000_000 },
  { symbol: 'SIE', name: 'Siemens AG', assetClass: 'Ações', exchangeId: 'xetra', currency: 'EUR', avgDailyVolumeUSD: 300_000_000 },
  { symbol: 'ASML', name: 'ASML Holding', assetClass: 'Ações', exchangeId: 'amsterdam', currency: 'EUR', avgDailyVolumeUSD: 900_000_000 },
  { symbol: 'MC', name: 'LVMH', assetClass: 'Ações', exchangeId: 'euronext', currency: 'EUR', avgDailyVolumeUSD: 500_000_000 },
  { symbol: 'TTE', name: 'TotalEnergies', assetClass: 'Ações', exchangeId: 'euronext', currency: 'EUR', avgDailyVolumeUSD: 350_000_000 },
  { symbol: 'NESN', name: 'Nestlé SA', assetClass: 'Ações', exchangeId: 'six', currency: 'CHF', avgDailyVolumeUSD: 400_000_000 },
  { symbol: 'NOVN', name: 'Novartis AG', assetClass: 'Ações', exchangeId: 'six', currency: 'CHF', avgDailyVolumeUSD: 300_000_000 },
  { symbol: '7203', name: 'Toyota Motor', assetClass: 'Ações', exchangeId: 'tse', currency: 'JPY', avgDailyVolumeUSD: 600_000_000 },
  { symbol: '6758', name: 'Sony Group', assetClass: 'Ações', exchangeId: 'tse', currency: 'JPY', avgDailyVolumeUSD: 400_000_000 },
  { symbol: '9988', name: 'Alibaba Group', assetClass: 'Ações', exchangeId: 'hkex', currency: 'HKD', avgDailyVolumeUSD: 500_000_000 },
  { symbol: '0700', name: 'Tencent Holdings', assetClass: 'Ações', exchangeId: 'hkex', currency: 'HKD', avgDailyVolumeUSD: 700_000_000 },
  { symbol: '600519', name: 'Kweichow Moutai', assetClass: 'Ações', exchangeId: 'shanghai', currency: 'CNY', avgDailyVolumeUSD: 300_000_000 },
  { symbol: 'RELIANCE', name: 'Reliance Industries', assetClass: 'Ações', exchangeId: 'nse', currency: 'INR', avgDailyVolumeUSD: 250_000_000 },
  { symbol: 'TCS', name: 'Tata Consultancy', assetClass: 'Ações', exchangeId: 'nse', currency: 'INR', avgDailyVolumeUSD: 150_000_000 },
  { symbol: '005930', name: 'Samsung Electronics', assetClass: 'Ações', exchangeId: 'krx', currency: 'KRW', avgDailyVolumeUSD: 500_000_000 },
  { symbol: '2330', name: 'TSMC', assetClass: 'Ações', exchangeId: 'twse', currency: 'TWD', avgDailyVolumeUSD: 800_000_000 },
  { symbol: 'BHP', name: 'BHP Group', assetClass: 'Ações', exchangeId: 'asx', currency: 'AUD', avgDailyVolumeUSD: 300_000_000 },
  { symbol: 'CSL', name: 'CSL Limited', assetClass: 'Ações', exchangeId: 'asx', currency: 'AUD', avgDailyVolumeUSD: 120_000_000 },
  { symbol: 'RY', name: 'Royal Bank of Canada', assetClass: 'Ações', exchangeId: 'tsx', currency: 'CAD', avgDailyVolumeUSD: 200_000_000 },
  { symbol: 'SHOP', name: 'Shopify Inc.', assetClass: 'Ações', exchangeId: 'tsx', currency: 'CAD', avgDailyVolumeUSD: 300_000_000 },
  { symbol: 'NPN', name: 'Naspers Ltd', assetClass: 'Ações', exchangeId: 'jse', currency: 'ZAR', avgDailyVolumeUSD: 80_000_000 },
  { symbol: 'AMXL', name: 'América Móvil', assetClass: 'Ações', exchangeId: 'bmv', currency: 'MXN', avgDailyVolumeUSD: 100_000_000 },
  { symbol: 'YPFD', name: 'YPF Sociedad Anónima', assetClass: 'Ações', exchangeId: 'bcba', currency: 'ARS', avgDailyVolumeUSD: 40_000_000 },

  // ───────── Índices ─────────
  { symbol: '^GSPC', name: 'S&P 500', assetClass: 'Índices', exchangeId: 'nyse', currency: 'USD', avgDailyVolumeUSD: 400_000_000_000 },
  { symbol: '^DJI', name: 'Dow Jones Industrial', assetClass: 'Índices', exchangeId: 'nyse', currency: 'USD', avgDailyVolumeUSD: 300_000_000_000 },
  { symbol: '^IXIC', name: 'Nasdaq Composite', assetClass: 'Índices', exchangeId: 'nasdaq', currency: 'USD', avgDailyVolumeUSD: 350_000_000_000 },
  { symbol: '^VIX', name: 'CBOE Volatility Index', assetClass: 'Índices', exchangeId: 'cboe_vix', currency: 'USD', avgDailyVolumeUSD: 0 },
  { symbol: 'IBOV', name: 'Ibovespa', assetClass: 'Índices', exchangeId: 'b3', currency: 'BRL', avgDailyVolumeUSD: 6_000_000_000 },
  { symbol: '^FTSE', name: 'FTSE 100', assetClass: 'Índices', exchangeId: 'london', currency: 'GBP', avgDailyVolumeUSD: 15_000_000_000 },
  { symbol: '^DAX', name: 'DAX 40', assetClass: 'Índices', exchangeId: 'xetra', currency: 'EUR', avgDailyVolumeUSD: 20_000_000_000 },
  { symbol: '^CAC', name: 'CAC 40', assetClass: 'Índices', exchangeId: 'euronext', currency: 'EUR', avgDailyVolumeUSD: 12_000_000_000 },
  { symbol: '^N225', name: 'Nikkei 225', assetClass: 'Índices', exchangeId: 'tse', currency: 'JPY', avgDailyVolumeUSD: 25_000_000_000 },
  { symbol: '^HSI', name: 'Hang Seng', assetClass: 'Índices', exchangeId: 'hkex', currency: 'HKD', avgDailyVolumeUSD: 18_000_000_000 },
  { symbol: '^SSEC', name: 'Shanghai Composite', assetClass: 'Índices', exchangeId: 'shanghai', currency: 'CNY', avgDailyVolumeUSD: 30_000_000_000 },
  { symbol: '^NSEI', name: 'Nifty 50', assetClass: 'Índices', exchangeId: 'nse', currency: 'INR', avgDailyVolumeUSD: 10_000_000_000 },
  { symbol: '^KS11', name: 'KOSPI', assetClass: 'Índices', exchangeId: 'krx', currency: 'KRW', avgDailyVolumeUSD: 8_000_000_000 },
  { symbol: '^AXJO', name: 'S&P/ASX 200', assetClass: 'Índices', exchangeId: 'asx', currency: 'AUD', avgDailyVolumeUSD: 6_000_000_000 },
  { symbol: '^GSPTSE', name: 'S&P/TSX Composite', assetClass: 'Índices', exchangeId: 'tsx', currency: 'CAD', avgDailyVolumeUSD: 7_000_000_000 },

  // ───────── Commodities ─────────
  { symbol: 'GC=F', name: 'Ouro (Gold Futures)', assetClass: 'Commodities', exchangeId: 'nyse', currency: 'USD', avgDailyVolumeUSD: 180_000_000_000, contractUnit: '100 t oz' },
  { symbol: 'SI=F', name: 'Prata (Silver Futures)', assetClass: 'Commodities', exchangeId: 'nyse', currency: 'USD', avgDailyVolumeUSD: 30_000_000_000, contractUnit: '5.000 t oz' },
  { symbol: 'CL=F', name: 'Petróleo WTI', assetClass: 'Commodities', exchangeId: 'nyse', currency: 'USD', avgDailyVolumeUSD: 250_000_000_000, contractUnit: '1.000 bbl' },
  { symbol: 'BZ=F', name: 'Petróleo Brent', assetClass: 'Commodities', exchangeId: 'london', currency: 'USD', avgDailyVolumeUSD: 200_000_000_000, contractUnit: '1.000 bbl' },
  { symbol: 'NG=F', name: 'Gás Natural (Henry Hub)', assetClass: 'Commodities', exchangeId: 'nyse', currency: 'USD', avgDailyVolumeUSD: 40_000_000_000, contractUnit: '10.000 MMBtu' },
  { symbol: 'HG=F', name: 'Cobre', assetClass: 'Commodities', exchangeId: 'nyse', currency: 'USD', avgDailyVolumeUSD: 60_000_000_000, contractUnit: '25.000 lb' },
  { symbol: 'PL=F', name: 'Platina', assetClass: 'Commodities', exchangeId: 'nyse', currency: 'USD', avgDailyVolumeUSD: 3_000_000_000, contractUnit: '50 t oz' },
  { symbol: 'ZC=F', name: 'Milho (Corn)', assetClass: 'Commodities', exchangeId: 'cboe_vix', currency: 'USD', avgDailyVolumeUSD: 15_000_000_000, contractUnit: '5.000 bu' },
  { symbol: 'ZS=F', name: 'Soja (Soybean)', assetClass: 'Commodities', exchangeId: 'cboe_vix', currency: 'USD', avgDailyVolumeUSD: 20_000_000_000, contractUnit: '5.000 bu' },
  { symbol: 'ZW=F', name: 'Trigo (Wheat)', assetClass: 'Commodities', exchangeId: 'cboe_vix', currency: 'USD', avgDailyVolumeUSD: 12_000_000_000, contractUnit: '5.000 bu' },
  { symbol: 'KC=F', name: 'Café Arábica', assetClass: 'Commodities', exchangeId: 'cboe_vix', currency: 'USD', avgDailyVolumeUSD: 6_000_000_000, contractUnit: '37.500 lb' },
  { symbol: 'SB=F', name: 'Açúcar Cristal', assetClass: 'Commodities', exchangeId: 'cboe_vix', currency: 'USD', avgDailyVolumeUSD: 7_000_000_000, contractUnit: '112.000 lb' },
  { symbol: 'CT=F', name: 'Algodão', assetClass: 'Commodities', exchangeId: 'cboe_vix', currency: 'USD', avgDailyVolumeUSD: 3_000_000_000, contractUnit: '50.000 lb' },
  { symbol: 'LE=F', name: 'Boi Gordo', assetClass: 'Commodities', exchangeId: 'cboe_vix', currency: 'USD', avgDailyVolumeUSD: 1_000_000_000, contractUnit: '40.000 lb' },

  // ───────── Forex ─────────
  { symbol: 'EURUSD', name: 'Euro / Dólar Americano', assetClass: 'Forex', exchangeId: 'nyse', currency: 'USD', avgDailyVolumeUSD: 1_200_000_000_000 },
  { symbol: 'USDJPY', name: 'Dólar Americano / Iene', assetClass: 'Forex', exchangeId: 'tse', currency: 'JPY', avgDailyVolumeUSD: 550_000_000_000 },
  { symbol: 'GBPUSD', name: 'Libra / Dólar Americano', assetClass: 'Forex', exchangeId: 'london', currency: 'USD', avgDailyVolumeUSD: 350_000_000_000 },
  { symbol: 'USDCHF', name: 'Dólar / Franco Suíço', assetClass: 'Forex', exchangeId: 'six', currency: 'CHF', avgDailyVolumeUSD: 180_000_000_000 },
  { symbol: 'AUDUSD', name: 'Dólar Australiano / Dólar', assetClass: 'Forex', exchangeId: 'asx', currency: 'USD', avgDailyVolumeUSD: 200_000_000_000 },
  { symbol: 'USDCAD', name: 'Dólar / Dólar Canadense', assetClass: 'Forex', exchangeId: 'tsx', currency: 'CAD', avgDailyVolumeUSD: 150_000_000_000 },
  { symbol: 'USDCNY', name: 'Dólar / Yuan', assetClass: 'Forex', exchangeId: 'shanghai', currency: 'CNY', avgDailyVolumeUSD: 250_000_000_000 },
  { symbol: 'USDBRL', name: 'Dólar / Real', assetClass: 'Forex', exchangeId: 'b3', currency: 'BRL', avgDailyVolumeUSD: 30_000_000_000 },
  { symbol: 'USDMXN', name: 'Dólar / Peso Mexicano', assetClass: 'Forex', exchangeId: 'bmv', currency: 'MXN', avgDailyVolumeUSD: 25_000_000_000 },
  { symbol: 'USDINR', name: 'Dólar / Rupia', assetClass: 'Forex', exchangeId: 'nse', currency: 'INR', avgDailyVolumeUSD: 20_000_000_000 },
  { symbol: 'NZDUSD', name: 'Dólar Neozelandês / Dólar', assetClass: 'Forex', exchangeId: 'nzx', currency: 'USD', avgDailyVolumeUSD: 60_000_000_000 },
  { symbol: 'USDZAR', name: 'Dólar / Rand', assetClass: 'Forex', exchangeId: 'jse', currency: 'ZAR', avgDailyVolumeUSD: 18_000_000_000 },
  { symbol: 'EURGBP', name: 'Euro / Libra', assetClass: 'Forex', exchangeId: 'london', currency: 'GBP', avgDailyVolumeUSD: 90_000_000_000 },
  { symbol: 'XAUUSD', name: 'Ouro Spot / Dólar', assetClass: 'Forex', exchangeId: 'london', currency: 'USD', avgDailyVolumeUSD: 150_000_000_000 },

  // ───────── Cripto ─────────
  { symbol: 'BTCUSD', name: 'Bitcoin', assetClass: 'Cripto', exchangeId: 'nasdaq', currency: 'USD', avgDailyVolumeUSD: 30_000_000_000 },
  { symbol: 'ETHUSD', name: 'Ethereum', assetClass: 'Cripto', exchangeId: 'nasdaq', currency: 'USD', avgDailyVolumeUSD: 15_000_000_000 },
  { symbol: 'SOLUSD', name: 'Solana', assetClass: 'Cripto', exchangeId: 'nasdaq', currency: 'USD', avgDailyVolumeUSD: 4_000_000_000 },
  { symbol: 'XRPUSD', name: 'XRP', assetClass: 'Cripto', exchangeId: 'nasdaq', currency: 'USD', avgDailyVolumeUSD: 3_000_000_000 },
  { symbol: 'ADAUSD', name: 'Cardano', assetClass: 'Cripto', exchangeId: 'nasdaq', currency: 'USD', avgDailyVolumeUSD: 1_000_000_000 },
  { symbol: 'DOGEUSD', name: 'Dogecoin', assetClass: 'Cripto', exchangeId: 'nasdaq', currency: 'USD', avgDailyVolumeUSD: 1_500_000_000 },
];

export const ASSET_CLASSES: AssetClass[] = ['Ações', 'Commodities', 'Forex', 'Índices', 'Cripto'];

/** Currencies that trade essentially 24h on weekdays (forex/cripto). */
export const ALWAYS_OPEN_CLASSES: AssetClass[] = ['Cripto'];
