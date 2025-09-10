// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.30; // match Foundry default compiler

abstract contract BridgeEvents {
    event Locked(address indexed user, uint256 amount, uint256 timestamp);
    event Unlocked(address indexed user, uint256 amount, uint256 timestamp);
    event Minted(address indexed user, uint256 amount, uint256 timestamp);
    event Burned(address indexed user, uint256 amount, uint256 timestamp);
}
