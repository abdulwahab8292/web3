// SPDX-License-Identifier: Unlicense
pragma solidity ^0.8.13;

import "forge-std/Test.sol";
import "../src/Coin.sol";

contract TestCoin is Test {
    Coin c;

    function setUp() public {
        c = new Coin();
    }
    function testMint() public {
        
    }
    
}
