// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";

interface IMintableERC20 {
    function mint(address to, uint256 amount) external;
}

contract MockAsterDEX {
    IMintableERC20 public usdc;

    mapping(address => uint256) public balances;

    constructor(address _usdc) {
        usdc = IMintableERC20(_usdc);
    }

    function deposit(uint256 amount) external {
        require(amount > 0, "zero amount");
        IERC20(address(usdc)).transferFrom(msg.sender, address(this), amount);
        balances[msg.sender] += amount;
    }

    // ✅ ACTUAL YIELD (10% mint)
    function simulateYield(address user) external {
        uint256 reward = (balances[user] * 10) / 100;
        usdc.mint(user, reward);
    }

    function balanceOf(address user) external view returns (uint256) {
        return balances[user];
    }
}