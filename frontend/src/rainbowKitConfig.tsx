"use client"

import {getDefaultConfig} from "@rainbow-me/rainbowkit"
import {anvil} from "wagmi/chains"
import { defineChain } from 'viem'

// Define Somnia Testnet
const somniaTestnet = defineChain({
  id: 50312,
  name: 'Somnia Testnet',
  network: 'somnia-testnet',
  nativeCurrency: {
    decimals: 18,
    name: 'Somnia',
    symbol: 'STT',
  },
  rpcUrls: {
    default: {
      http: ['https://dream-rpc.somnia.network/'],
    },
    public: {
      http: ['https://dream-rpc.somnia.network/'],
    },
  },
  blockExplorers: {
    default: {
      name: 'Somnia Explorer',
      url: 'https://shannon-explorer.somnia.network/'
    },
  },
  testnet: true,
})

export default getDefaultConfig({
    appName: "Rann",
    projectId: process.env.NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID!,
    chains: [somniaTestnet, anvil],
    ssr: false
})