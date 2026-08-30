export const NAV_ITEMS = [
    { to: "/", title: "Dashboard" },
    { to: "/search", title: "Search" },
    { to: "/watchlist", title: "Watchlist" }
]

export const ALERT_TYPE_OPTIONS = [
    { value: 'upper', label: 'Upper' },
    { value: 'lower', label: 'Lower' },
];

export const CONDITION_OPTIONS = [
    { value: 'greater', label: 'Greater than (>)' },
    { value: 'less', label: 'Less than (<)' },
];

// TradingView Charts
export const MARKET_OVERVIEW_WIDGET_CONFIG = {
    colorTheme: 'dark',
    dateRange: '12M',
    locale: 'en',
    largeChartUrl: '',
    isTransparent: true,
    showFloatingTooltip: true,
    plotLineColorGrowing: '#0FEDBE',
    plotLineColorFalling: '#EF4444',
    gridLineColor: 'rgba(240, 243, 250, 0)',
    scaleFontColor: '#DBDBDB',
    belowLineFillColorGrowing: 'rgba(41, 98, 255, 0.12)',
    belowLineFillColorFalling: 'rgba(41, 98, 255, 0.12)',
    belowLineFillColorGrowingBottom: 'rgba(41, 98, 255, 0)',
    belowLineFillColorFallingBottom: 'rgba(41, 98, 255, 0)',
    symbolActiveColor: 'rgba(15, 237, 190, 0.05)',
    tabs: [
        {
            title: 'Technology',
            symbols: [
                { s: 'NASDAQ:AAPL', d: 'Apple' },
                { s: 'NASDAQ:MSFT', d: 'Microsoft' },
                { s: 'NASDAQ:NVDA', d: 'NVIDIA' },
                { s: 'NASDAQ:AMD', d: 'AMD' },
                { s: 'NASDAQ:ADBE', d: 'Adobe' },
                { s: 'NYSE:CRM', d: 'Salesforce' },
            ],
        },
        {
            title: 'Healthcare',
            symbols: [
                { s: 'NYSE:JNJ', d: 'Johnson & Johnson' },
                { s: 'NYSE:UNH', d: 'UnitedHealth Group' },
                { s: 'NYSE:PFE', d: 'Pfizer' },
                { s: 'NASDAQ:ABBV', d: 'AbbVie' },
                { s: 'NYSE:MRK', d: 'Merck' },
                { s: 'NYSE:TMO', d: 'Thermo Fisher' },
            ],
        },
        {
            title: 'Energy',
            symbols: [
                { s: 'NYSE:XOM', d: 'Exxon Mobil' },
                { s: 'NYSE:CVX', d: 'Chevron' },
                { s: 'NYSE:COP', d: 'ConocoPhillips' },
                { s: 'NYSE:SLB', d: 'Schlumberger' },
                { s: 'NYSE:EOG', d: 'EOG Resources' },
                { s: 'NYSE:PSX', d: 'Phillips 66' },
            ],
        },
        {
            title: 'Financials',
            symbols: [
                { s: 'NYSE:JPM', d: 'JPMorgan Chase' },
                { s: 'NYSE:GS', d: 'Goldman Sachs' },
                { s: 'NYSE:MS', d: 'Morgan Stanley' },
                { s: 'NYSE:BLK', d: 'BlackRock' },
                { s: 'NYSE:V', d: 'Visa' },
                { s: 'NYSE:AXP', d: 'American Express' },
            ],
        },
        {
            title: 'Industrials',
            symbols: [
                { s: 'NYSE:BA', d: 'Boeing' },
                { s: 'NYSE:CAT', d: 'Caterpillar' },
                { s: 'NYSE:GE', d: 'GE Aerospace' },
                { s: 'NYSE:HON', d: 'Honeywell' },
                { s: 'NYSE:UPS', d: 'UPS' },
                { s: 'NYSE:RTX', d: 'Raytheon' },
            ],
        },
    ],
    support_host: 'https://www.tradingview.com',
    backgroundColor: '#141414',
    width: '100%',
    height: 600,
    showSymbolLogo: true,
    showChart: true,
};

export const HEATMAP_WIDGET_CONFIG = {
    dataSource: 'SPX500',
    blockSize: 'market_cap_basic',
    blockColor: 'change',
    grouping: 'sector',
    isTransparent: true,
    locale: 'en',
    symbolUrl: '',
    colorTheme: 'dark',
    exchanges: [],
    hasTopBar: false,
    isDataSetEnabled: false,
    isZoomEnabled: true,
    hasSymbolTooltip: true,
    isMonoSize: false,
    width: '100%',
    height: '600',
};

export const TOP_STORIES_WIDGET_CONFIG = {
    displayMode: 'regular',
    feedMode: 'market',
    colorTheme: 'dark',
    isTransparent: true,
    locale: 'en',
    market: 'stock',
    width: '100%',
    height: '600',
};

export const MARKET_DATA_WIDGET_CONFIG = {
    title: 'Market Overview',
    width: '100%',
    height: 600,
    locale: 'en',
    showSymbolLogo: true,
    colorTheme: 'dark',
    isTransparent: false,
    backgroundColor: '#0F0F0F',
    symbolsGroups: [
        {
            name: 'Technology',
            symbols: [
                { name: 'NASDAQ:AAPL', displayName: 'Apple' },
                { name: 'NASDAQ:MSFT', displayName: 'Microsoft' },
                { name: 'NASDAQ:NVDA', displayName: 'NVIDIA' },
                { name: 'NASDAQ:GOOGL', displayName: 'Alphabet' },
                { name: 'NASDAQ:META', displayName: 'Meta' },
                { name: 'NASDAQ:AMD', displayName: 'AMD' },
            ],
        },
        {
            name: 'Healthcare',
            symbols: [
                { name: 'NYSE:JNJ', displayName: 'Johnson & Johnson' },
                { name: 'NYSE:UNH', displayName: 'UnitedHealth' },
                { name: 'NYSE:PFE', displayName: 'Pfizer' },
                { name: 'NASDAQ:ABBV', displayName: 'AbbVie' },
                { name: 'NYSE:MRK', displayName: 'Merck' },
            ],
        },
        {
            name: 'Energy',
            symbols: [
                { name: 'NYSE:XOM', displayName: 'Exxon Mobil' },
                { name: 'NYSE:CVX', displayName: 'Chevron' },
                { name: 'NYSE:COP', displayName: 'ConocoPhillips' },
                { name: 'NYSE:SLB', displayName: 'Schlumberger' },
                { name: 'NYSE:EOG', displayName: 'EOG Resources' },
            ],
        },
        {
            name: 'Consumer Goods',
            symbols: [
                { name: 'NYSE:PG', displayName: 'Procter & Gamble' },
                { name: 'NYSE:KO', displayName: 'Coca-Cola' },
                { name: 'NYSE:PEP', displayName: 'PepsiCo' },
                { name: 'NASDAQ:COST', displayName: 'Costco' },
                { name: 'NYSE:WMT', displayName: 'Walmart' },
            ],
        },
        {
            name: 'Communication',
            symbols: [
                { name: 'NASDAQ:NFLX', displayName: 'Netflix' },
                { name: 'NYSE:DIS', displayName: 'Disney' },
                { name: 'NASDAQ:CMCSA', displayName: 'Comcast' },
                { name: 'NYSE:T', displayName: 'AT&T' },
                { name: 'NASDAQ:TMUS', displayName: 'T-Mobile' },
            ],
        },
        {
            name: 'Industrials',
            symbols: [
                { name: 'NYSE:BA', displayName: 'Boeing' },
                { name: 'NYSE:CAT', displayName: 'Caterpillar' },
                { name: 'NYSE:GE', displayName: 'GE Aerospace' },
                { name: 'NYSE:HON', displayName: 'Honeywell' },
                { name: 'NYSE:UPS', displayName: 'UPS' },
            ],
        },
        {
            name: 'Real Estate',
            symbols: [
                { name: 'NYSE:AMT', displayName: 'American Tower' },
                { name: 'NYSE:PLD', displayName: 'Prologis' },
                { name: 'NYSE:CCI', displayName: 'Crown Castle' },
                { name: 'NYSE:SPG', displayName: 'Simon Property' },
                { name: 'NYSE:WELL', displayName: 'Welltower' },
            ],
        },
    ],
};

export const SYMBOL_INFO_WIDGET_CONFIG = (symbol) => ({
    symbol: symbol.toUpperCase(),
    colorTheme: 'dark',
    isTransparent: true,
    locale: 'en',
    width: '100%',
    height: 170,
});

export const CANDLE_CHART_WIDGET_CONFIG = (symbol) => ({
    allow_symbol_change: false,
    calendar: false,
    details: true,
    hide_side_toolbar: true,
    hide_top_toolbar: false,
    hide_legend: false,
    hide_volume: false,
    hotlist: false,
    interval: 'D',
    locale: 'en',
    save_image: false,
    style: 1,
    symbol: symbol.toUpperCase(),
    theme: 'dark',
    timezone: 'Etc/UTC',
    backgroundColor: '#141414',
    gridColor: '#141414',
    watchlist: [],
    withdateranges: false,
    compareSymbols: [],
    studies: [],
    width: '100%',
    height: 600,
});

export const BASELINE_WIDGET_CONFIG = (symbol) => ({
    allow_symbol_change: false,
    calendar: false,
    details: false,
    hide_side_toolbar: true,
    hide_top_toolbar: false,
    hide_legend: false,
    hide_volume: false,
    hotlist: false,
    interval: 'D',
    locale: 'en',
    save_image: false,
    style: 10,
    symbol: symbol.toUpperCase(),
    theme: 'dark',
    timezone: 'Etc/UTC',
    backgroundColor: '#141414',
    gridColor: '#141414',
    watchlist: [],
    withdateranges: false,
    compareSymbols: [],
    studies: [],
    width: '100%',
    height: 600,
});

export const TECHNICAL_ANALYSIS_WIDGET_CONFIG = (symbol) => ({
    symbol: symbol.toUpperCase(),
    colorTheme: 'dark',
    isTransparent: 'true',
    locale: 'en',
    width: '100%',
    height: 400,
    interval: '1h',
    largeChartUrl: '',
});

export const COMPANY_PROFILE_WIDGET_CONFIG = (symbol) => ({
    symbol: symbol.toUpperCase(),
    colorTheme: 'dark',
    isTransparent: 'true',
    locale: 'en',
    width: '100%',
    height: 440,
});

export const COMPANY_FINANCIALS_WIDGET_CONFIG = (symbol) => ({
    symbol: symbol.toUpperCase(),
    colorTheme: 'dark',
    isTransparent: 'true',
    locale: 'en',
    width: '100%',
    height: 464,
    displayMode: 'regular',
    largeChartUrl: '',
});



export const POPULAR_STOCK_SYMBOLS = [
    // Tech Giants (the big technology companies)
    'AAPL',
    'MSFT',
    'GOOGL',
    'AMZN',
    'TSLA',
    'META',
    'NVDA',
    'NFLX',
    'ORCL',
    'CRM',

    // Growing Tech Companies
    'ADBE',
    'INTC',
    'AMD',
    'PYPL',
    'UBER',
    'ZOOM',
    'SPOT',
    'SQ',
    'SHOP',
    'ROKU',

    // Newer Tech Companies
    'SNOW',
    'PLTR',
    'COIN',
    'RBLX',
    'DDOG',
    'CRWD',
    'NET',
    'OKTA',
    'TWLO',
    'ZM',

    // Consumer & Delivery Apps
    'DOCU',
    'PTON',
    'PINS',
    'SNAP',
    'LYFT',
    'DASH',
    'ABNB',
    'RIVN',
    'LCID',
    'NIO',

    // International Companies
    'XPEV',
    'LI',
    'BABA',
    'JD',
    'PDD',
    'TME',
    'BILI',
    'DIDI',
    'GRAB',
    'SE',
];

export const NO_MARKET_NEWS =
    '<p class="mobile-text" style="margin:0 0 20px 0;font-size:16px;line-height:1.6;color:#4b5563;">No market news available today. Please check back tomorrow.</p>';

export const WATCHLIST_TABLE_HEADER = [
    'Company',
    'Symbol',
    'Price',
    'Change',
    'Market Cap',
    'P/E Ratio',
    'Remove'
];