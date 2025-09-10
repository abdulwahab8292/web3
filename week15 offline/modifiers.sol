// SPDX-License-Identifier: MIT
pragma solidity ^0.8.13;
contract Modifiers{
    uint256 number;
    address owner;
    constructor(){
        owner = msg.sender;
    }
    modifier onlyOwner(){
        require (owner == msg.sender,"Owner Authentication failed");
        _;//next() of middleware
    }
    function add (uint _a) public onlyOwner{
        number += _a;
    }
    function getNumber() public view returns(uint){
        return number;
    }
}