// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";

contract MockStaking {
    IERC20 public usdc;
    uint256 public totalStaked;

    mapping(address => uint256) public stakes;

    constructor(address _usdc) {
        usdc = IERC20(_usdc);
    }

    function stake(uint256 amount) external {
        require(amount > 0, "zero amount");
        usdc.transferFrom(msg.sender, address(this), amount);
        stakes[msg.sender] += amount;
        totalStaked += amount;
    }

    function balance() external view returns (uint256) {
        return totalStaked;
    }
}