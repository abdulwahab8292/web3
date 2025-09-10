//create a new account
const { Keypair, Connection, SystemProgram, Transaction } = require('@solana/web3.js');


const payer = Keypair.fromSecretKey(Uint8Array.from([234,214,165,71,46,136,149,226,69,231,81,121,178,177,129,74,253,98,136,223,99,118,61,168,63,111,137,217,143,104,68,96,170,210,212,176,0,28,121,18,105,47,55,187,81,15,183,173,139,231,164,236,252,154,83,48,96,186,212,139,133,1,200,68]));
const connection = new Connection('https://api.devnet.solana.com');

async function main() {
    const newAccount = Keypair.generate();
    const transaction = new Transaction();
    transaction.add(
        SystemProgram.transfer({
            fromPubkey : payer.publicKey,
            toPubkey : newAccount.publicKey,
            lamports : 0.01 * 1000000000,
        }),
    );
    await connection.sendTransaction(transaction,[payer]);
    console.log(`Transferred to ${newAccount.publicKey.toBase58()}`);
}
