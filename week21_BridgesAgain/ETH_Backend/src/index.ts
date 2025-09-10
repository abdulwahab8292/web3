import { JsonRpcProvider, ethers } from "ethers";

const provider = new JsonRpcProvider(
  "https://eth-mainnet.g.alchemy.com/v2/p7bCVaEgpv6fEeg22Mdvs"
);

async function pollBlock(blockNumber: number) {
  const transferTopic = ethers.id("Transfer(address,address,uint256)");

  const logs = await provider.getLogs({
    address: "0xdAC17F958D2ee523a2206206994597C13D831ec7", // USDT contract
    fromBlock: blockNumber,
    toBlock: blockNumber,
    topics: [transferTopic],
  });

  console.log(logs);
}
pollBlock(21495003);
