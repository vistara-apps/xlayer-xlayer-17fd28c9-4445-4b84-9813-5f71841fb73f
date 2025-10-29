import { http, createConfig } from 'wagmi';
import { xLayer } from 'wagmi/chains';
import { injected, walletConnect } from 'wagmi/connectors';
import { getDefaultConfig } from '@rainbow-me/rainbowkit';

const projectId = 'xlayer-17fd28c9-4445-4b84-9813-5f71841fb73f';

export const config = getDefaultConfig({
  appName: 'X Layer dApp',
  projectId: projectId,
  chains: [xLayer],
  transports: {
    [xLayer.id]: http('https://rpc.xlayer.tech'),
  },
  ssr: true,
});
