import { Connection, Keypair, VersionedTransaction } from '@solana/web3.js';
import axios from 'axios';
import { Wallet } from '@project-serum/anchor';
import bs58 from 'bs58';
require ("dotenv").config();
const connection = new Connection('https://api-mainnet-beta.solana.com');
const wallet = new Wallet(Keypair.fromSecretKey(bs58.decode(process.env.PRIVATE_KEY)));
async function main() {
    const response = await (axios.get('https://quote-api.jup.ag/v6/quote?inputMint=So11111111111111111111111111111111111111112&outputMint=EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v&amount=100000000&slippageBps=50
'
        )
    ) 
    const quoteResponse = response.data;
    try {
        const response = await (
            await axios.post("https://quote-api")
        )
    } catch (error) {
        
    }
}