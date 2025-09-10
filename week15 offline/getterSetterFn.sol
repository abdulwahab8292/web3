// SPDX-License-Identifier: MIT
pragma solidity ^0.8.13;
contract Fn {
    uint private num;
    constructor(){
        num = 0;
    }
    function setter(uint _value)public {
        num = _value;
    }
    function getter()public view returns(uint){
        return num;
    }
}