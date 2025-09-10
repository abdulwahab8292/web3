// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.30;

// Import Foundry's Test utilities
import "forge-std/Test.sol";

// Import the contract you want to test
import {Tokens} from "../src/tokens/Tokens.sol";

contract TestTokens is Test {
    Tokens public token;//---> It means token is a variable that will hold a reference (pointer) to a deployed instance of the Tokens contract.
    /*
        Inside setUp(), you’re basically saying:
        “Before every test, deploy a new clean version of my token contract with the name MyToken and symbol MTK, and assign it to the token variable so I can interact with it.”
        That way, each test starts with a fresh state and doesn’t carry over balances or mints from the previous test.
    */
    function setUp() public {
        /*
         => new Tokens("MyToken", "MTK")---> This deploys a fresh instance of your Tokens contract inside the test environment.
         => token = new Tokens("MyToken", "MTK");--> The new Tokens contract that was just deployed gets assigned to your previously declared variable:
         => So now, token points to this deployed instance.
        */
        token = new Tokens("MyToken", "MTK");
    }
    //This is warning so we can ignore
    function testInitialSupply() public {
        assertEq(token.totalSupply(),0,"Initial supply should be zero");
    }

    function testBalance() public {
        address to = address(0x123);
        uint256 amount = 100* 10 ** 18; 
        token.mint(to,amount);
        assertEq(token.balanceOf(to),amount,"Balance should be 100*10**18");
    }
}

