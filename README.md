# X Layer dApp - Production Ready

A modern, production-ready decentralized application built on X Layer (OKX L2 Network).

## Features

- ⚡ **High Performance**: Built on X Layer with 5,000 TPS capability
- 💰 **Low Gas Fees**: Negligible transaction costs compared to Ethereum
- 🔗 **EVM Compatible**: Full compatibility with Ethereum smart contracts
- 🪙 **OKB Native**: Powered by OKB token with 18 decimals
- 🎨 **Modern UI**: Sleek interface built with Tailwind CSS
- 🔐 **Wallet Integration**: RainbowKit for seamless wallet connections

## Tech Stack

- **Next.js 15+** with App Router
- **React 19**
- **Wagmi v2** for wallet connection and chain configuration
- **Viem** for blockchain interactions
- **RainbowKit** for wallet UI
- **Tailwind CSS** for styling
- **TypeScript** for type safety

## X Layer Network Details

- **Chain ID**: 196
- **RPC**: https://rpc.xlayer.tech
- **Native Token**: OKB (18 decimals)
- **Block Explorer**: https://www.okx.com/explorer/xlayer
- **TPS Capacity**: 5,000 transactions per second

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with providers
│   ├── page.tsx            # Main page
│   ├── providers.tsx       # Wagmi and RainbowKit providers
│   └── globals.css         # Global styles
├── components/
│   ├── Header.tsx          # Header with wallet connection
│   ├── NetworkInfo.tsx     # Network information display
│   ├── SendTransaction.tsx # Transaction sending interface
│   ├── Features.tsx        # Feature cards
│   └── Stats.tsx           # Network statistics
├── lib/
│   ├── wagmi.ts           # Wagmi configuration
│   └── constants.ts       # App constants
└── package.json
```

## Features

### Wallet Connection
- Connect with multiple wallet providers via RainbowKit
- Automatic network switching to X Layer
- Display wallet address and balance

### Network Information
- Real-time block number updates
- Current gas price display
- Network statistics
- User balance tracking

### Send Transactions
- Send OKB to any address
- Real-time transaction status
- Transaction hash with explorer link
- Error handling and user feedback

## Deployment

Build for production:
```bash
npm run build
```

Start production server:
```bash
npm start
```

## Environment Variables

No environment variables required for basic functionality. The app uses X Layer's public RPC endpoint.

## License

MIT
