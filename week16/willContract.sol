// SPDX-License-Identifier: MIT
pragma solidity ^0.8.13;

contract Will {
    address public owner;
    address public beneficiary;
    uint public lastPing; // last time owner proved alive

    constructor(address payable _beneficiary) payable {
        require(_beneficiary != address(0), "Invalid beneficiary");
        owner = msg.sender;
        beneficiary = _beneficiary;
        lastPing = block.timestamp; // initialized at deployment
    }

    modifier onlyOwner() {
        require(msg.sender == owner, "Not contract owner");
        _;
    }

    // allow owner to update beneficiary
    function changeBeneficiary(address _newBeneficiary) public onlyOwner {
        require(_newBeneficiary != address(0), "Invalid beneficiary");
        beneficiary = _newBeneficiary;
    }

    // deposit ether
    function deposit() public payable onlyOwner {}

    // check contract balance
    function checkBalance() public view returns (uint) {
        return address(this).balance;
    }

    // withdraw funds (only owner)
    function withdraw(uint _amount) public onlyOwner {
        require(_amount <= address(this).balance, "Insufficient balance");
        payable(owner).transfer(_amount);
    }

    // ping function (keeps the owner alive)
    function ping() public onlyOwner {
        lastPing = block.timestamp;
    }

    // drain function (beneficiary can call if no ping > 1 year)
    function drain() public {
        require(msg.sender == beneficiary, "Not beneficiary");
        require(block.timestamp > lastPing + 365 days, "Owner still active");

        payable(beneficiary).transfer(address(this).balance);
    }
}
