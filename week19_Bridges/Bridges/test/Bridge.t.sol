// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.30;

import {Test} from "forge-std/Test.sol";
import {USDT} from "../src/tokens/USDT.sol";
import {Bridge} from "../src/Bridge.sol";

contract BridgeTest is Test {
    USDT public usdt;
    Bridge public bridge;
    address public user = address(0x123);

    function setUp() public {
        // Deploy USDT token
        usdt = new USDT();

        // Deploy Bridge with USDT token
        bridge = new Bridge(usdt);

        // Mint 1000 USDT to the user
        usdt.mint(user, 1000 * 10**18);
    }

    function testLockFunds() public {
        vm.startPrank(user);
        usdt.approve(address(bridge), 100 * 10**18);
        bridge.lockFunds(100 * 10**18);
        vm.stopPrank();

        assertEq(bridge.getLockedBalance(user), 100 * 10**18);
    }

    function testUnlockFunds() public {
        vm.startPrank(user);
        usdt.approve(address(bridge), 200 * 10**18);
        bridge.lockFunds(200 * 10**18);

        bridge.unlockFunds(150 * 10**18);
        vm.stopPrank();

        // Locked balance remaining
        assertEq(bridge.getLockedBalance(user), 50 * 10**18);

        // USDT balance in user's wallet after unlock
        assertEq(usdt.balanceOf(user), 950 * 10**18); // 1000 minted - 200 locked + 150 unlocked
    }

    
}
