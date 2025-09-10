// SPDX-License-Identifier: MIT
pragma solidity ^0.8.30;
import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol"; 
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

contract PeggedTokens is ERC20, Ownable {
    //Initialize the token with a name, symbol and provide who is the owner of the contract
    constructor () ERC20("WKirat", "WKIR") Ownable(msg.sender){
    }
    function mint(address to, uint256 _amount) public onlyOwner {
        _mint(to, _amount);
    }
    function burn(address _to, uint amount)public onlyOwner{
        _burn(_to, amount);
    }
}
