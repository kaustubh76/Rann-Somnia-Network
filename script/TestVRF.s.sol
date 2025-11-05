// SPDX-License-Identifier: MIT
pragma solidity ^0.8.18;

import {Script, console} from "forge-std/Script.sol";

contract TestDeploy is Script {
    function run() external {
        address dao = 0x0000000000000000000000000000000000000456;
        address gameMaster = 0x5c6E63E3681D4EB7dEeaA0B4e6C552C636d28263;

        console.log("DAO:", dao);
        console.log("Game Master:", gameMaster);
        console.log("Both are valid addresses");

        // Test that addresses are not zero
        require(dao != address(0), "DAO is zero");
        require(gameMaster != address(0), "Game Master is zero");

        console.log("Validation passed!");
    }
}
