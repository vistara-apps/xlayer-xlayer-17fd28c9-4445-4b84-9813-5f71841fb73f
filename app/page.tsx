import { Header } from '@/components/Header';
import { Features } from '@/components/Features';
import { NetworkInfo } from '@/components/NetworkInfo';
import { SendTransaction } from '@/components/SendTransaction';
import { Stats } from '@/components/Stats';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-900">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-white text-3xl font-bold mb-2">
            Welcome to X Layer
          </h2>
          <p className="text-gray-400 text-lg">
            Experience the power of OKX L2 with 5,000 TPS and negligible gas fees
          </p>
        </div>

        <div className="mb-8">
          <Stats />
        </div>

        <div className="mb-8">
          <Features />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <NetworkInfo />
          <SendTransaction />
        </div>

        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 shadow-lg">
          <h3 className="text-white text-xl font-bold mb-4">About X Layer</h3>
          <div className="space-y-3 text-gray-400">
            <p>
              X Layer is a high-performance Layer 2 solution built on Polygon CDK, offering:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Chain ID: 196 (X Layer mainnet)</li>
              <li>Native token: OKB with 18 decimals</li>
              <li>RPC endpoint: https://rpc.xlayer.tech</li>
              <li>Block explorer: https://www.okx.com/explorer/xlayer</li>
              <li>Full EVM compatibility for seamless dApp migration</li>
              <li>Up to 5,000 transactions per second</li>
              <li>Significantly lower gas fees compared to Ethereum mainnet</li>
            </ul>
          </div>
        </div>
      </main>

      <footer className="bg-gray-900 border-t border-gray-700 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-gray-400 text-center text-sm">
            Built on X Layer (OKX L2) • Chain ID: 196 • Powered by OKB
          </p>
        </div>
      </footer>
    </div>
  );
}
