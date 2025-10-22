# BrainBurst - Spontaneous Brilliance on X Layer

A micro-consultation marketplace built on X Layer (OKX L2) connecting experts with brands and individuals for quick 3-minute problem-solving sessions.

## Features

- **Instant Expert Matching**: Browse and book consultants based on expertise
- **Verified Skills**: On-chain reputation and attestation system
- **Atomic Payments**: Secure, instant payments in OKB with low gas fees
- **Credit Packages**: Bulk purchase options for brands and teams
- **Fast Finality**: Leverages X Layer's 5,000 TPS capability

## Tech Stack

- **Frontend**: Next.js 15 + React 19
- **Blockchain**: X Layer (Chain ID: 196)
- **Wallet**: Wagmi v2 + Viem
- **Styling**: Tailwind CSS
- **Icons**: Heroicons

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Create `.env.local` file:
```bash
cp .env.local.example .env.local
```

3. Add your WalletConnect Project ID to `.env.local`

4. Run development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## X Layer Network Details

- **Chain ID**: 196
- **RPC**: https://rpc.xlayer.tech
- **Native Token**: OKB (18 decimals)
- **Explorer**: https://www.okx.com/explorer/xlayer
- **Gas Fees**: Negligible compared to Ethereum
- **TPS**: 5,000 transactions per second

## Smart Contract Integration

This dApp is designed to work with smart contracts for:
- Consultant registration and profile management
- Booking and escrow for consultations
- Atomic payment release upon completion
- Credit token minting and management
- On-chain reputation and reviews

## Wallet Connection

Supports:
- OKX Wallet (recommended)
- MetaMask
- WalletConnect compatible wallets

## License

MIT
