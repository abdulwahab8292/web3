// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.30;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

/// @title USDT Token (Test)
/// @notice Simple ERC20 token with mint/burn functionality, owned by deployer
contract USDT is ERC20, Ownable {
    constructor() ERC20("Tether USD", "USDT") Ownable(address(this)) {}

    /// @notice Mint new tokens to an address (only owner)
    function mint(address to, uint256 amount) external onlyOwner {
        _mint(to, amount);
    }

    /// @notice Burn tokens from an address (only owner)
    function burn(address from, uint256 amount) external onlyOwner {
        _burn(from, amount);
    }
}
