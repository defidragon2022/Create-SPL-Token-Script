import { Keypair, LAMPORTS_PER_SOL,clusterApiUrl, Connection } from "@solana/web3.js";
import * as fs from 'fs';
const bs58 =  require('bs58');


const connection = new Connection(clusterApiUrl("devnet")); 


const keypair = Keypair.generate();
console.log(`Generated new KeyPair. Wallet PublicKey: `, keypair.publicKey.toString());

const privateKey = bs58.encode(keypair.secretKey);
console.log(`Wallet PrivateKey:`, privateKey);


const secret_array = keypair.secretKey    
    .toString() 
    .split(',') 
    .map(value=>Number(value)); 

const secret = JSON.stringify(secret_array); 

fs.writeFile('secret.json', secret, 'utf8', function(err) {
    if (err) throw err;
    console.log('Wrote secret key to guideSecret.json.');
});


(async()=>{
    const airdropSignature = connection.requestAirdrop(
        keypair.publicKey,
        LAMPORTS_PER_SOL,
    );
    try{
        const txId = await airdropSignature;     
        console.log(`Airdrop Transaction Id: ${txId}`);        
        console.log(`https://explorer.solana.com/tx/${txId}?cluster=devnet`)
    }
    catch(err){
        console.log(err);
    }    
})()