import { useState } from "react";
import { useSolana } from "../hooks/useSolana";
import {
  PublicKey,
  SystemProgram,
  Transaction,
  Keypair,
} from "@solana/web3.js";
import {
  MINT_SIZE,
  TOKEN_PROGRAM_ID,
  createInitializeMintInstruction,
  getMinimumBalanceForRentExemptMint,
  getAssociatedTokenAddress,
  createAssociatedTokenAccountInstruction,
  createMintToInstruction,
} from "@solana/spl-token";
import {
  createCreateMetadataAccountV3Instruction,
} from "@metaplex-foundation/mpl-token-metadata";

// Token Metadata Program ID
const TOKEN_METADATA_PROGRAM_ID = new PublicKey(
  "metaqbxxUerdq28cj1RbAWkYQm3ybzjb6a8bt518x1s"
);

export const CreateToken = () => {
  const { connection, publicKey, signTransaction, sendTransaction } = useSolana();

  const [formData, setFormData] = useState({
    name: "",
    symbol: "",
    decimals: 9,
    image: "",
    description: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!publicKey) {
      setError("Please connect your wallet first");
      return;
    }

    setIsLoading(true);
    setError("");
    setSuccess("");

    try {
      const mintKeypair = Keypair.generate();

      const lamports = await connection.getMinimumBalanceForRentExemptMint();

      const associatedTokenAccount = await getAssociatedTokenAddress(
        mintKeypair.publicKey,
        publicKey
      );

      // Derive metadata PDA
      const [metadataPDA] = PublicKey.findProgramAddressSync(
        [
          Buffer.from("metadata"),
          TOKEN_METADATA_PROGRAM_ID.toBuffer(),
          mintKeypair.publicKey.toBuffer(),
        ],
        TOKEN_METADATA_PROGRAM_ID
      );

      const transaction = new Transaction().add(
        // Create Mint Account
        SystemProgram.createAccount({
          fromPubkey: publicKey,
          newAccountPubkey: mintKeypair.publicKey,
          space: MINT_SIZE,
          lamports,
          programId: TOKEN_PROGRAM_ID,
        }),

        // Initialize Mint
        createInitializeMintInstruction(
          mintKeypair.publicKey,
          formData.decimals,
          publicKey,
          publicKey
        ),

        // Create Associated Token Account
        createAssociatedTokenAccountInstruction(
          publicKey,
          associatedTokenAccount,
          publicKey,
          mintKeypair.publicKey
        ),

        // Mint tokens to ATA
        createMintToInstruction(
          mintKeypair.publicKey,
          associatedTokenAccount,
          publicKey,
          1_000_000_000 // Adjust supply
        ),

        // Create Metadata Account
        createCreateMetadataAccountV3Instruction(
          {
            metadata: metadataPDA,
            mint: mintKeypair.publicKey,
            mintAuthority: publicKey,
            payer: publicKey,
            updateAuthority: publicKey,
          },
          {
            createMetadataAccountArgsV3: {
              data: {
                name: formData.name,
                symbol: formData.symbol,
                uri: formData.image ? formData.image : "", // For production: upload JSON with metadata to Arweave/IPFS
                sellerFeeBasisPoints: 0,
                creators: null,
                collection: null,
                uses: null,
              },
              isMutable: true,
              collectionDetails: null,
            },
          }
        )
      );

      transaction.feePayer = publicKey;
      transaction.recentBlockhash = (
        await connection.getLatestBlockhash()
      ).blockhash;

      // Sign with mint keypair first (for account creation)
      transaction.sign(mintKeypair);

      // Then sign with wallet
      const signedTx = await signTransaction(transaction);
      const txid = await connection.sendRawTransaction(signedTx.serialize());
      await connection.confirmTransaction(txid, "confirmed");

      setSuccess(
        `Token created! Mint Address: ${mintKeypair.publicKey.toBase58()}`
      );
      console.log("Transaction ID:", txid);
      console.log("Mint Address:", mintKeypair.publicKey.toBase58());
    } catch (err) {
      console.error(err);
      setError(err.message || "Transaction failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-3">Create New Token</h2>

      {error && <p className="text-red-500">{error}</p>}
      {success && <p className="text-green-600">{success}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name & Symbol */}
        <input
          type="text"
          name="name"
          placeholder="Token Name"
          value={formData.name}
          onChange={handleInputChange}
          required
          className="border p-2 rounded w-full"
        />
        <input
          type="text"
          name="symbol"
          placeholder="Symbol"
          value={formData.symbol}
          onChange={handleInputChange}
          required
          className="border p-2 rounded w-full"
        />

        {/* Decimals */}
        <select
          name="decimals"
          value={formData.decimals}
          onChange={handleInputChange}
          className="border p-2 rounded w-full"
        >
          {[...Array(10).keys()].map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>

        {/* Image URL */}
        <input
          type="url"
          name="image"
          placeholder="Token Image URL"
          value={formData.image}
          onChange={handleInputChange}
          className="border p-2 rounded w-full"
        />

        {/* Description */}
        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleInputChange}
          className="border p-2 rounded w-full"
        ></textarea>

        <button
          type="submit"
          disabled={!publicKey || isLoading}
          className="bg-blue-500 text-white px-4 py-2 rounded w-full"
        >
          {isLoading ? "Creating..." : "Create Token"}
        </button>
      </form>
    </div>
  );
};
