// SPDX-License-Identifier: Unlicense
pragma solidity ^0.8.13;
import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";

contract Coin is ERC20 {
    address owner;
    constructor() ERC20("Coin", "COIN") {
        _mint(msg.sender, 1000 * 10 ** decimals());
        owner = msg.sender;
    }

    function mint(address _to, uint256){
        
    }
}
