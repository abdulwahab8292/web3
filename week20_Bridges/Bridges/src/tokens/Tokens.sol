// SPDX-License-Identifier: MIT
pragma solidity ^0.8.30;
import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol"; 
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

/**
    Project not completed we will try to do so in lecture 21
*/
contract Tokens is ERC20, Ownable {
    //Initialize the token with a name, symbol and provide who is the owner of the contract
    constructor () ERC20("Kirat", "KIR") Ownable(msg.sender){
    }
    function mint(address to, uint256 _amount) public onlyOwner {
        _mint(to, _amount);
    }

}
