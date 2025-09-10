// SPDX-License-Identifier: MIT
pragma solidity ^0.8.13;

// ---------------- Interface ----------------
interface IStorage {
    function add() external;
    function getNum() external view returns(uint);
}

// ---------------- Proxy Contract ----------------
contract Contract2 {
    IStorage public storageContract;

    // Pass the Storage contract address here
    constructor(address _storageAddress) {
        storageContract = IStorage(_storageAddress);
    }

    function proxyAdd() public {
        storageContract.add();
    }

    function proxyGet() public view returns(uint) {
        return storageContract.getNum();
    }
}

