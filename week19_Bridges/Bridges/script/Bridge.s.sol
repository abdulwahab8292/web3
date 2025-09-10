// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.30;

import {Script} from "forge-std/Script.sol";
import {Bridge} from "../src/Bridge.sol";
import {USDT} from "../src/tokens/USDT.sol";

contract BridgeScript is Script {
    Bridge public bridge;
    USDT public usdt;

    function setUp() public {
        usdt = new USDT(); // deploy the USDT contract
    }

    function run() public {
        vm.startBroadcast();

        bridge = new Bridge(usdt); // deploy the Bridge contract

        vm.stopBroadcast();
    }
}
