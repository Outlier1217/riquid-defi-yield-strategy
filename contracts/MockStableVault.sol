// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";

contract MockStableVault {
    IERC20 public usdc;
    uint256 public totalStable;

    constructor(address _usdc) {
        usdc = IERC20(_usdc);
    }

    function deposit(uint256 amount) external {
        require(amount > 0, "zero amount");
        usdc.transferFrom(msg.sender, address(this), amount);
        totalStable += amount;
    }

    function balance() external view returns (uint256) {
        return totalStable;
    }
}