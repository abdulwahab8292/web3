// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.30;

import {USDT} from "./tokens/USDT.sol";
import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";

/// @title Bridge Contract for locking and unlocking USDT
/// @notice Users approve the bridge to spend their USDT and can lock/unlock tokens
contract Bridge {
    mapping(address => uint256) private lockedBalances;
    address private USDTaddr;

    /// @notice Initialize bridge with deployed USDT token
    constructor(address _usdt) {
        require(_usdt != address(0), "Invalid USDT address");
        USDTaddr = _usdt;
    }

    /// @notice Lock USDT in the bridge
    /// @dev User must approve the bridge first
    function lockFunds(uint256 _amount) public {
        require(_amount > 0, "Amount must be > 0");
        uint256 allowedBalanceToLock = IERC20(USDTaddr).allowance(msg.sender, address(this));
        require(allowedBalanceToLock >= _amount, "Bridge not approved");
        require(IERC20(USDTaddr).balanceOf(msg.sender) >= _amount, "Insufficient USDT balance");
        bool success = IERC20(USDTaddr).transferFrom(msg.sender, address(this), _amount);
        require(success, "USDT transfer failed");
        lockedBalances[msg.sender] += _amount;
    }

    /// @notice Unlock USDT from the bridge
    function unlockFunds(uint256 _amount) public {
        require(lockedBalances[msg.sender] >= _amount, "Insufficient balance");
        lockedBalances[msg.sender] -= _amount;
        bool success = IERC20(USDTaddr).transfer(msg.sender, _amount);
        require(success, "USDT transfer failed");
    }

    /// @notice Get the locked balance of a user
    function getLockedBalance(address _user) public view returns (uint256) {
        return lockedBalances[_user];
    }
}
