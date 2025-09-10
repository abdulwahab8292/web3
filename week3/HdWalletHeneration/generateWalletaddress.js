import { generateMnemonic, mnemonicToSeedSync } from "bip39";
import pkg from "ethereumjs-wallet";
import keccak256 from "keccak256";

const { hdkey } = pkg; // Destructure hdkey from the default import

// Generate a mnemonic phrase
const mnemonic = generateMnemonic();
console.log("Generated Mnemonic: " + mnemonic);

// Convert mnemonic to seed
const seed = mnemonicToSeedSync(mnemonic);

// Generate HD wallet from seed
const hdWallet = hdkey.fromMasterSeed(seed);

// Derive the first account using the HD wallet
const wallet = hdWallet.derivePath("m/44'/60'/0'/0/0").getWallet();

// Get the private key
const privateKey = wallet.getPrivateKeyString();
console.log("Private Key: " + privateKey);

// Get the public key
const publicKey = wallet.getPublicKeyString();
console.log("Public Key: " + publicKey);

// Generate the address
const address =
  "0x" + keccak256(wallet.getPublicKey()).slice(-20).toString("hex");
console.log("Address: " + address);
