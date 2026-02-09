// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";

interface IAsterDEX {
    function deposit(uint256 amount) external;
    function simulateYield(address user) external;
}

interface IStableVault {
    function deposit(uint256 amount) external;
}

interface IStaking {
    function stake(uint256 amount) external;
}

interface IVault {
    function totalDeposits() external view returns (uint256);
    function transferToStrategy(uint256 amount) external;
}

contract StrategyEngine {
    IERC20 public usdc;
    IAsterDEX public aster;
    IStableVault public stableVault;
    IStaking public staking;
    IVault public vault;

    constructor(
        address _usdc,
        address _aster,
        address _stableVault,
        address _staking
    ) {
        usdc = IERC20(_usdc);
        aster = IAsterDEX(_aster);
        stableVault = IStableVault(_stableVault);
        staking = IStaking(_staking);
    }

    // 🔐 ONE TIME SET
    function setVault(address _vault) external {
        require(address(vault) == address(0), "vault already set");
        vault = IVault(_vault);
    }

    // 🤖 FULLY AUTONOMOUS
    function executeCycle() external {
        uint256 amount = vault.totalDeposits();
        if (amount == 0) return;

        // Pull funds
        vault.transferToStrategy(amount);

        // Primary yield
        usdc.approve(address(aster), amount);
        aster.deposit(amount);

        // Simulate yield
        aster.simulateYield(address(this));

        uint256 reward = usdc.balanceOf(address(this));
        if (reward == 0) return;

        uint256 stablePart = (reward * 40) / 100;
        uint256 stakePart = reward - stablePart;

        if (stablePart > 0) {
            usdc.approve(address(stableVault), stablePart);
            stableVault.deposit(stablePart);
        }

        if (stakePart > 0) {
            usdc.approve(address(staking), stakePart);
            staking.stake(stakePart);
        }
    }
}