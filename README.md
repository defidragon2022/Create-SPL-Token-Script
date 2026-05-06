# Create Solana Token

This project contains simple scripts to:
- generate a Solana wallet and save it to `secret.json`
- request a devnet airdrop for testing
- mint a fungible token using Metaplex UMI

## Project files

- `wallet.ts`: creates a new keypair, writes `secret.json`, requests 1 SOL airdrop on devnet.
- `mint.ts`: mints a fungible token using the wallet from `secret.json`.
- `mint.js`: compiled JavaScript version of `mint.ts`.
- `token.json`: token metadata reference (currently not read by `mint.ts`).
- `secret.json`: private key byte array used by the mint script.

## Requirements

- Node.js 18+
- npm
- Internet access to Solana RPC

## Install

Run in the project folder:

```bash
npm install
```

## How to run

### 1) Generate a wallet (devnet)

```bash
npx ts-node wallet.ts
```

What this does:
- creates a new wallet keypair
- prints public key and private key (base58)
- writes the secret key array into `secret.json`
- requests 1 SOL on devnet and prints explorer tx link

Important:
- Every run creates a new wallet and overwrites `secret.json`.
- Keep `secret.json` private.

### 2) Mint token

Current `mint.ts` is set to mainnet RPC:

- `https://api.mainnet-beta.solana.com`

Run with TypeScript:

```bash
npx ts-node mint.ts
```

Or run JavaScript directly:

```bash
node mint.js
```

If successful, it prints:
- token mint public key
- success message: `Successfully minted 100M tokens (...)`

## Network notes (important)

- `wallet.ts` uses devnet.
- `mint.ts` uses mainnet.

So a wallet funded only by devnet airdrop cannot pay for mainnet minting fees.
If you want test minting, change RPC in `mint.ts` to devnet:

```ts
const umi = createUmi('https://api.devnet.solana.com');
```

## Customize token values

In `mint.ts`, update the metadata and supply values:

- `name`
- `symbol`
- `uri` (metadata URI)
- `decimals`
- `amount`

Current mint settings are:
- `decimals: 8`
- `amount: 100000000_00000000` (100M with 8 decimals)

## Security

- Never share `secret.json`.
- Do not commit real private keys to git.
- Use a separate wallet for testing and production.

## Common issues

- Insufficient funds: fund the wallet on the same network used by `mint.ts`.
- RPC/network mismatch: ensure both scripts target the intended cluster.
- Package errors: run `npm install` again.
- TypeScript run errors: use `npx ts-node mint.ts` and `npx ts-node wallet.ts`.
