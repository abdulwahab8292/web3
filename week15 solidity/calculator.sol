// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;
contract Calculator {
    int256 private num;
    constructor (int256 _num){
        num = _num;
    }
    function add(int256 _value)public{
        num += _value;
    }
    function subtract(int256 _value)public{
        num -= _value;
    }
    function multiply(int256 _value)public{
        num *= _value;
    }
    function divide(int256 _value) public{
        require(_value!=0, "Divide By Zero Error!"); //require function is used to check the condition, if the condition is not met, it will)
       num /= _value;
    }
    function getvalue()public view returns (int256){
        return num;
    }
}
