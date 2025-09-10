// SPDX-License-Identifier: MIT
pragma solidity ^0.8.30;

import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";

/**
 * @title BridgeBase
 * @author Abdul Wahab
 * @notice One-way bridge from Ethereum to Base chain for a token.
 * @dev 
 * - Users lock tokens on Ethereum and receive equivalent tokens on Base.
 * - Tokens on Base can be burned to allow unlocking back on Ethereum.
 */
contract BridgeBase is Ownable {
    /// @notice ERC20 token on Base chain
    IERC20 public tokenAddress;

    /// @notice Mapping to track user balances on Base
    mapping(address => uint256) public balances;

    /// @notice Events
    event Burned(address indexed user, uint256 amount);
    event Withdrawn(address indexed user, uint256 amount);
    event ReleasedOnOtherSide(address indexed user, uint256 amount);

    constructor(address _tokenAddress) Ownable(msg.sender) {
        tokenAddress = IERC20(_tokenAddress);
    }

    /**
     * @notice Withdraw tokens from Base bridge back to user
     * @dev User can withdraw only their balance on Base
     */
    function withdraw() public {
        uint256 amount = balances[msg.sender];
        require(amount > 0, "No tokens to withdraw");

        balances[msg.sender] = 0;
        require(tokenAddress.transfer(msg.sender, amount), "Transfer failed");

        emit Withdrawn(msg.sender, amount);
    }

    /**
     * @notice Burn tokens on Base to unlock on Ethereum
     * @param _amount Amount of tokens to burn
     * @dev User must approve this contract before calling
     */
    function burn(uint256 _amount) public {
        require(_amount > 0, "Amount must be > 0");
        require(tokenAddress.transferFrom(msg.sender, address(this), _amount), "Transfer failed");

        balances[msg.sender] += _amount;

        emit Burned(msg.sender, _amount);
    }

    /**
     * @notice Called by bridge operator after tokens are burned on Base
     * @param _user User address whose tokens were burned
     * @param _amount Amount burned
     * @dev Only owner (bridge operator) can call this to release tokens on Ethereum
     */
    function releaseOnOtherside(address _user, uint256 _amount) public onlyOwner {
        require(_user != address(0), "Invalid address");
        require(balances[_user] >= _amount, "Insufficient balance");

        balances[_user] -= _amount;
        emit ReleasedOnOtherSide(_user, _amount);
    }
}
