import { percentAmount, generateSigner, signerIdentity, createSignerFromKeypair } from '@metaplex-foundation/umi'
import { TokenStandard, createAndMint } from '@metaplex-foundation/mpl-token-metadata'
import { createUmi } from '@metaplex-foundation/umi-bundle-defaults';
import { mplCandyMachine } from "@metaplex-foundation/mpl-candy-machine";
import  "@solana/web3.js";
import * as fs from 'fs';


const secretData = JSON.parse(fs.readFileSync('./secret.json', 'utf-8'));
//https://api.mainnet-beta.solana.com Mainnet RPC
//https://api.devnet.solana.com Devnet RPC
const umi = createUmi('https://api.mainnet-beta.solana.com'); 

const userWallet = umi.eddsa.createKeypairFromSecretKey(new Uint8Array(secretData));
const userWalletSigner = createSignerFromKeypair(umi, userWallet);

const metadata = {
    name: "Defi Dragon",
    symbol: "$DFD",
    uri: "https://aqua-panicky-hippopotamus-387.mypinata.cloud/ipfs/QmPR33uTkMnSHeEFfDEWKFJAcsnsavc4n7GPRJmMXs9Dubd6D",
};

const mint = generateSigner(umi);
umi.use(signerIdentity(userWalletSigner));
umi.use(mplCandyMachine())

createAndMint(umi, {
    mint,
    authority: umi.identity,
    name: metadata.name,
    symbol: metadata.symbol,
    uri: metadata.uri,
    sellerFeeBasisPoints: percentAmount(0),
    decimals: 8,
    amount: 100000000_00000000,
    tokenOwner: userWallet.publicKey,
    tokenStandard: TokenStandard.Fungible,
    }).sendAndConfirm(umi).then(() => {
    console.log("Successfully minted 100M tokens (", mint.publicKey, ")");
});
