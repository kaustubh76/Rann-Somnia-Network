// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {RannToken} from "../src/RannToken.sol";
import {Script} from "../lib/forge-std/src/Script.sol";

contract DeployRannTokenOnly is Script {
    function run() external returns (RannToken) {
        vm.startBroadcast();
        RannToken rannToken = new RannToken();
        vm.stopBroadcast();
        return rannToken;
    }
}
