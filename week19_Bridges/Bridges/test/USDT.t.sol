// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8
import {Test} from "forge-std/Test.sol";
import {USDT} from "../src/tokens/USDT.sol";

contract USDTTest is Test {
    USDT public usdt;

    function setUp() public {
        usdt = new USDT();
    }

    function testMint() public {
        usdt.mint(address(this), 1000*10**18);
        assertEq(usdt.balanceOf(address(this)), 1000*10**18);
    }

    function testBurn() public {
        usdt.mint(address(this), 1000*10**18);
        usdt.burn(address(this), 500*10**18);
        assertEq(usdt.balanceOf(address(this)), 500*10**18);
    }
}
