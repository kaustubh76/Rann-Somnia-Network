// SPDX-License-Identifier: MIT
pragma solidity ^0.8.18;

import {Script, console} from "forge-std/Script.sol";
import {RannToken} from "../src/RannToken.sol";
import {YodhaNFT} from "../src/Chaavani/YodhaNFT.sol";
import {Gurukul} from "../src/Gurukul/Gurukul.sol";
import {Bazaar} from "../src/Bazaar/Bazaar.sol";
import {KurukshetraFactory} from "../src/Kurukshetra/KurukshetraFactory.sol";
import {HelperConfig} from "./HelperConfig.s.sol";

contract DeployAll is Script {
    address constant DAO_ADDRESS = 0x0000000000000000000000000000000000000456;
    address constant GAME_MASTER_KEY = 0x5c6E63E3681D4EB7dEeaA0B4e6C552C636d28263;

    function run() external {
        HelperConfig config = new HelperConfig();
        HelperConfig.NetworkConfig memory networkConfig = config.getConfig();

        vm.startBroadcast();

        // Deploy RannToken
        RannToken rannToken = new RannToken();
        console.log("RannToken deployed to:", address(rannToken));

        // Deploy YodhaNFT
        YodhaNFT yodhaNFT = new YodhaNFT(DAO_ADDRESS, GAME_MASTER_KEY);
        console.log("YodhaNFT deployed to:", address(yodhaNFT));

        // Deploy Gurukul
        Gurukul gurukul = new Gurukul(
            DAO_ADDRESS,
            address(yodhaNFT),
            networkConfig.initialNumberOfQuestions,
            GAME_MASTER_KEY,
            networkConfig.initialQuestionsToOptions,
            networkConfig.initialIpfsCid
        );
        console.log("Gurukul deployed to:", address(gurukul));

        // Set Gurukul in YodhaNFT
        yodhaNFT.setGurukul(address(gurukul));
        console.log("Gurukul set in YodhaNFT");

        // Deploy Bazaar
        Bazaar bazaar = new Bazaar(address(yodhaNFT), address(rannToken));
        console.log("Bazaar deployed to:", address(bazaar));

        // Deploy KurukshetraFactory
        KurukshetraFactory factory = new KurukshetraFactory(
            networkConfig.costToInfluence,
            networkConfig.costToDefluence,
            address(rannToken),
            GAME_MASTER_KEY,
            address(yodhaNFT),
            networkConfig.betAmount
        );
        console.log("KurukshetraFactory deployed to:", address(factory));

        // Set KurukshetraFactory in YodhaNFT
        yodhaNFT.setKurukshetraFactory(address(factory));
        console.log("KurukshetraFactory set in YodhaNFT");

        vm.stopBroadcast();

        console.log("\n========================================");
        console.log("DEPLOYMENT COMPLETE!");
        console.log("========================================");
        console.log("RannToken:           ", address(rannToken));
        console.log("YodhaNFT:            ", address(yodhaNFT));
        console.log("Gurukul:             ", address(gurukul));
        console.log("Bazaar:              ", address(bazaar));
        console.log("KurukshetraFactory:  ", address(factory));
        console.log("========================================\n");
    }
}
