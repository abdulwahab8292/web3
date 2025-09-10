// SPDX-License-Identifier: MIT
pragma solidity ^0.8.13;
import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract HappCoin is ERC20,Ownable {
    constructor() ERC20("HappCoin","HAP") Ownable(msg.sender){
        _mint(msg.sender,100000000 * 10 ** decimals());
    }
   function minto(address _account,uint256 _amount)public onlyOwner(){
        _mint(_account,_amount);
   }
}