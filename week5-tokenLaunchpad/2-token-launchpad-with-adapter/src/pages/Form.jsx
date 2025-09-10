import { useState } from "react";
import { 
  getMinimumBalanceForRentExemptMint,
  createInitializeMint2Instruction,
  MINT_SIZE,
  TOKEN_PROGRAM_ID,
  createAssociatedTokenAccountInstruction,
  getAssociatedTokenAddressSync,
  ASSOCIATED_TOKEN_PROGRAM_ID,
  createMintToInstruction
} from "@solana/spl-token";
import { 
  Keypair,
  SystemProgram,
  Transaction
} from "@solana/web3.js";
import { useSolana } from "../hooks/useSolana";
import { useConnection } from "../hooks/useConnection";

export const Form = () => {
  const [formData, setFormData] = useState({
    tokenName: "",
    tokenSymbol: "",
    tokenDecimals: 0,
    tokenSupply: 0,
    tokenDescription: "",
  });

  const { wallet } = useSolana();
  const connection = useConnection();

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormData({
      ...formData,
      [name]: type === "number" ? Number(value) : value
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    if (!wallet || !wallet.connected || !wallet.publicKey || !wallet.sendTransaction) {
      alert("Please connect your wallet");
      return;
    }

    try {
      const publicKey = wallet.publicKey;
      const sendTransaction = wallet.sendTransaction;
      const decimals = formData.tokenDecimals || 9;
      const supply = formData.tokenSupply || 0;

      const lamports = await getMinimumBalanceForRentExemptMint(connection);
      const mintKeypair = Keypair.generate();

      // Derive ATA for creator
      const ata = getAssociatedTokenAddressSync(
        mintKeypair.publicKey,
        publicKey,
        false,
        TOKEN_PROGRAM_ID,
        ASSOCIATED_TOKEN_PROGRAM_ID
      );

      // Build transaction: Mint account + Init mint + Create ATA + MintTo
      const transaction = new Transaction().add(
        SystemProgram.createAccount({
          fromPubkey: publicKey,
          newAccountPubkey: mintKeypair.publicKey,
          space: MINT_SIZE,
          lamports,
          programId: TOKEN_PROGRAM_ID
        }),
        createInitializeMint2Instruction(
          mintKeypair.publicKey,
          decimals,
          publicKey, // mint authority
          publicKey, // freeze authority
          TOKEN_PROGRAM_ID
        ),
        createAssociatedTokenAccountInstruction(
          publicKey,      // payer
          ata,            // ATA address
          publicKey,      // ATA owner
          mintKeypair.publicKey,
          TOKEN_PROGRAM_ID,
          ASSOCIATED_TOKEN_PROGRAM_ID
        )
      );

      // Mint initial supply if > 0
      if (supply > 0) {
        transaction.add(
          createMintToInstruction(
            mintKeypair.publicKey,
            ata,
            publicKey,
            BigInt(supply) * BigInt(10 ** decimals)
          )
        );
      }

      // Set fee payer & blockhash
      transaction.feePayer = publicKey;
      transaction.recentBlockhash = (await connection.getRecentBlockhash()).blockhash;

      // Sign with mint keypair (new account)
      transaction.partialSign(mintKeypair);

      // Send and confirm
      const txSignature = await sendTransaction(transaction, connection);
      await connection.confirmTransaction(txSignature, "confirmed");

      alert(`✅ Mint created: ${mintKeypair.publicKey.toBase58()}
✅ ATA: ${ata.toBase58()}
✅ Tx: ${txSignature}`);

      console.log("Mint created:", mintKeypair.publicKey.toBase58());
      console.log("ATA created:", ata.toBase58());
      console.log("Transaction signature:", txSignature);

    } catch (err) {
      console.error(err);
      alert("Error: " + err.message);
    }
  };

  return (
    <form onSubmit={submitHandler} className="space-y-4">
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex flex-col">
          <label htmlFor="tokenName">Token Name:</label>
          <input
            type="text"
            id="tokenName"
            name="tokenName"
            value={formData.tokenName}
            onChange={handleChange}
            className="border px-2 py-1 rounded"
          />
        </div>

        <div className="flex flex-col">
          <label htmlFor="tokenSymbol">Token Symbol:</label>
          <input
            type="text"
            id="tokenSymbol"
            name="tokenSymbol"
            value={formData.tokenSymbol}
            onChange={handleChange}
            className="border px-2 py-1 rounded"
          />
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex flex-col">
          <label htmlFor="tokenSupply">Token Supply:</label>
          <input
            type="number"
            id="tokenSupply"
            name="tokenSupply"
            min={0}
            value={formData.tokenSupply}
            onChange={handleChange}
            className="border px-2 py-1 rounded"
          />
        </div>

        <div className="flex flex-col">
          <label htmlFor="tokenDecimals">Token Decimals:</label>
          <input
            type="number"
            id="tokenDecimals"
            min={0}
            max={9}
            name="tokenDecimals"
            value={formData.tokenDecimals}
            onChange={handleChange}
            className="border px-2 py-1 rounded"
          />
        </div>
      </div>

      <div className="flex flex-col">
        <label htmlFor="tokenDescription">Token Description:</label>
        <textarea
          id="tokenDescription"
          name="tokenDescription"
          value={formData.tokenDescription}
          onChange={handleChange}
          className="border px-2 py-1 rounded"
        />
      </div>

      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
      >
        Create Token
      </button>
    </form>
  );
};
