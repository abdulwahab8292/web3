// SPDX-License-Identifier: MIT
pragma solidity ^0.8.13;
contract Money{
    uint public totalMoney;
    function deposit() public payable{
        totalMoney +=msg.value;
    }
    function drain(address payable _addr)public {
        payable(_addr).transfer(totalMoney);
        totalMoney = 0;
    }
}