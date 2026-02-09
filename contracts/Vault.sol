// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";

contract Vault {
    IERC20 public usdc;
    address public strategy;

    mapping(address => uint256) public balances;
    uint256 public totalDeposits;

    modifier onlyStrategy() {
        require(msg.sender == strategy, "not strategy");
        _;
    }

    constructor(address _usdc) {
        usdc = IERC20(_usdc);
    }

    // 🔐 ONE TIME SET
    function setStrategy(address _strategy) external {
        require(strategy == address(0), "strategy already set");
        strategy = _strategy;
    }

    // 👤 User deposit
    function deposit(uint256 amount) external {
        require(amount > 0, "zero deposit");
        usdc.transferFrom(msg.sender, address(this), amount);
        balances[msg.sender] += amount;
        totalDeposits += amount;
    }

    // 🤖 Strategy pulls funds
    function transferToStrategy(uint256 amount) external onlyStrategy {
        require(amount > 0, "zero amount");
        require(amount <= totalDeposits, "exceeds deposits");

        totalDeposits -= amount;
        usdc.transfer(strategy, amount);
    }
}