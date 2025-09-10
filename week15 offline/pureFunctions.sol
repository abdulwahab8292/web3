// SPDX-License-Identifier: MIT
pragma solidity ^0.8.13;
contract Storage{
    uint256 number;
    address owner;
    constructor(){
        owner = msg.sender;
    }
    function add(uint _a) public {
        require(owner == msg.sender,"Owner Authentication failed");
        number += _a;
    }
    function sub(uint _a) public {
        require (owner == msg.sender,"Owner auth failed");
        number -=_a;
    }
    //but code repetition can be seen so modifiers(like middleware) used to perform these checks
    function getNumber() public view returns(uint){
        return number;
    }
    function sum(uint _a, uint _b) public pure returns(uint){
        return _a + _b;
    }
}