// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract NameRegistry {
    mapping(address => string) private users;          // address -> username
    mapping(string => address) private reverseUsers;   // username -> address

    function signUp(string memory _userName) public {
        require(bytes(users[msg.sender]).length == 0, "You already signed up");
        require(reverseUsers[_userName] == address(0), "Username already taken");

        users[msg.sender] = _userName;
        reverseUsers[_userName] = msg.sender;
    }

    function getName(address _address) public view returns (string memory) {
        return users[_address];
    }

    function getAddress(string memory _userName) public view returns (address) {
        return reverseUsers[_userName];
    }
}
