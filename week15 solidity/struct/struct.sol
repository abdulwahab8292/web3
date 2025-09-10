// SPDX-License-Identifier: MIT
pragma solidity ^0.8.13;
contract PersonContract{
    struct Person{
        string name;
        uint age;
        address addr;
    }
    Person P1;
    constructor (){
        P1 =Person("Alice",25,msg.sender);
    }
    function getPerson()public view returns(string memory){
        return P1.name;
    }

}