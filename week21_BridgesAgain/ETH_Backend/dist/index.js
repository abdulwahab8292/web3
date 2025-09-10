"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const ethers_1 = require("ethers");
const provider = new ethers_1.JsonRpcProvider("https://eth-mainnet.g.alchemy.com/v2/p7bCVaEgpv6fEeg22Mdvs");
async function pollBlock(blockNumber) {
    const transferTopic = ethers_1.ethers.id("Transfer(address,address,uint256)");
    const logs = await provider.getLogs({
        address: "0xdAC17F958D2ee523a2206206994597C13D831ec7", // USDT contract
        fromBlock: blockNumber,
        toBlock: blockNumber + 2,
        topics: [transferTopic],
    });
    console.log(logs);
}
pollBlock(12346789);
//# sourceMappingURL=index.js.map