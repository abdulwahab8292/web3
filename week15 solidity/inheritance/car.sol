// SPDX-License-Identifier: MIT
pragma solidity ^0.8.13;
import "./vehicle.sol";
contract car is vehicle {
    uint public numberOfDoors;
    constructor(string memory _brand,uint _numberOfDoors) vehicle(_brand) {
        numberOfDoors = _numberOfDoors;
    }
    function description() public pure override returns (string memory){
        return "This is car";
    }
}