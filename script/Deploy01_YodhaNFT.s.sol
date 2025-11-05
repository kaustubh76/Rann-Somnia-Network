// SPDX-License-Identifier: MIT
pragma solidity ^0.8.18;

import {Script, console} from "forge-std/Script.sol";
import {YodhaNFT} from "../src/Chaavani/YodhaNFT.sol";

contract DeployYodhaNFT is Script {
    function run() external returns (address) {
        vm.startBroadcast();

        YodhaNFT yodhaNFT = new YodhaNFT(
            0x0000000000000000000000000000000000000456, // DAO
            0x5c6E63E3681D4EB7dEeaA0B4e6C552C636d28263  // Game Master
        );

        console.log("YodhaNFT deployed to:", address(yodhaNFT));

        vm.stopBroadcast();
        return address(yodhaNFT);
    }
}
