export const XLAYER_CHAIN = {
  id: 196,
  name: 'X Layer',
  network: 'xlayer',
  nativeCurrency: {
    decimals: 18,
    name: 'OKB',
    symbol: 'OKB',
  },
  rpcUrls: {
    default: { http: ['https://rpc.xlayer.tech'] },
    public: { http: ['https://rpc.xlayer.tech'] },
  },
  blockExplorers: {
    default: { name: 'OKX Explorer', url: 'https://www.okx.com/explorer/xlayer' },
  },
} as const;

export const FEATURES = [
  {
    title: '5,000 TPS',
    description: 'High-performance blockchain built on Polygon CDK',
    icon: '⚡',
  },
  {
    title: 'Low Gas Fees',
    description: 'Negligible transaction costs compared to Ethereum',
    icon: '💰',
  },
  {
    title: 'EVM Compatible',
    description: 'Full compatibility with Ethereum smart contracts',
    icon: '🔗',
  },
  {
    title: 'OKB Native',
    description: 'Powered by OKB token with 18 decimals',
    icon: '🪙',
  },
];
