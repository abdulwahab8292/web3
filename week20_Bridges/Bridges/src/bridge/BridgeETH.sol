// SPDX-License-Identifier: MIT
pragma solidity ^0.8.30;

import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";

/**
 * @title BridgeETH
 * @notice A one-way bridge from Ethereum to Base chain for WKIR tokens.
 */
contract BridgeETH is Ownable {
    mapping(address => uint256) private lockedBalances;
    IERC20 public token;

    event Locked(address indexed user, uint256 amount);
    event Unlocked(address indexed user, uint256 amount);
    event BurnedOnOtherSide(address indexed user, uint256 amount);

    constructor(address _contractAddress) Ownable(msg.sender) {
        token = IERC20(_contractAddress);
    }

    function lock(uint256 _amount) public {
        require(_amount > 0, "Amount should be > 0");
        require(token.allowance(msg.sender, address(this)) >= _amount, "Insufficient allowance");
        require(token.transferFrom(msg.sender, address(this), _amount), "Transfer failed");

        lockedBalances[msg.sender] += _amount;
        emit Locked(msg.sender, _amount);
    }

    /**
     * @notice Unlock tokens for a user after verification from Base chain
     * @dev Only the owner (bridge operator) can call this
     */
    function unlock(address _to, uint256 _amount) public onlyOwner {
        require(_to != address(0), "Invalid recipient");
        require(lockedBalances[_to] >= _amount, "Insufficient balance");

        lockedBalances[_to] -= _amount;
        require(token.transfer(_to, _amount), "Transfer failed");

        emit Unlocked(_to, _amount);
    }

    /**
     * @notice Called by bridge operator when tokens are burned on Base
     * @dev Updates internal state to allow unlocking on Ethereum
     */
    function burnedOnOtherside(address _user, uint256 _amount) public onlyOwner {
        require(_user != address(0), "Invalid user");
        require(_amount > 0, "Amount must be > 0");
        require(lockedBalances[_user] >= _amount, "Insufficient locked balance");

        lockedBalances[_user] -= _amount;

        emit BurnedOnOtherSide(_user, _amount);
    }

    /**
     * @notice Returns the locked balance of a user
     */
    function getLockedBalance(address _user) public view returns (uint256) {
        return lockedBalances[_user];
    }
}
