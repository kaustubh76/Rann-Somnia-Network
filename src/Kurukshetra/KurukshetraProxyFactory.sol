// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Clones} from "../../lib/openzeppelin-contracts/contracts/proxy/Clones.sol";
import {IYodhaNFT} from "../Interfaces/IYodhaNFT.sol";

/**
 * @title KurukshetraProxyFactory - Minimal Proxy Arena Factory
 * @author Yug Agarwal
 * @dev Creates lightweight clones of Kurukshetra implementation
 * @notice Uses EIP-1167 minimal proxy pattern - preserves ALL betting functionality
 */
contract KurukshetraProxyFactory {
    error KurukshetraFactory__InvalidAddress();
    error KurukshetraFactory__InvalidBetAmount();
    error KurukshetraFactory__InvalidCostToInfluence();
    error KurukshetraFactory__InvalidCostToDefluence();
    error KurukshetraFactory__NotArena();
    error KurukshetraFactory__NotInitialized();

    address public immutable implementation;
    address[] private arenas;
    mapping(address => bool) private isArena;
    mapping(address => IYodhaNFT.Ranking) private arenaRankings;
    address private immutable i_rannTokenAddress;
    address private immutable i_nearAiPublicKey;
    address private immutable i_yodhaNFTCollection;

    event NewArenaCreated(
        address indexed arenaAddress,
        IYodhaNFT.Ranking indexed ranking,
        uint256 costToInfluence,
        uint256 costToDefluence,
        uint256 betAmount
    );

    modifier onlyArenas() {
        if (!isArena[msg.sender]) revert KurukshetraFactory__NotArena();
        _;
    }

    /**
     * @param _implementation Address of deployed Kurukshetra implementation contract
     * @param _rannTokenAddress The RANN token address
     * @param _nearAiPublicKey The NEAR AI public key
     * @param _yodhaNFTCollection The YodhaNFT collection address
     */
    constructor(
        address _implementation,
        address _rannTokenAddress,
        address _nearAiPublicKey,
        address _yodhaNFTCollection
    ) {
        if (_implementation == address(0) || _rannTokenAddress == address(0) ||
            _nearAiPublicKey == address(0) || _yodhaNFTCollection == address(0)) {
            revert KurukshetraFactory__InvalidAddress();
        }

        implementation = _implementation;
        i_rannTokenAddress = _rannTokenAddress;
        i_nearAiPublicKey = _nearAiPublicKey;
        i_yodhaNFTCollection = _yodhaNFTCollection;
    }

    /**
     * @notice Create a new battle arena using minimal proxy
     * @dev Clones the implementation and initializes it
     * @param _costToInfluence Cost to influence the arena
     * @param _costToDefluence Cost to defluence the arena
     * @param _betAmount Betting amount for this arena
     * @param _ranking The ranking tier for this arena
     * @return Address of the new arena clone
     */
    function createArena(
        uint256 _costToInfluence,
        uint256 _costToDefluence,
        uint256 _betAmount,
        IYodhaNFT.Ranking _ranking
    ) external returns (address) {
        if (_betAmount == 0) revert KurukshetraFactory__InvalidBetAmount();
        if (_costToInfluence == 0) revert KurukshetraFactory__InvalidCostToInfluence();
        if (_costToDefluence == 0) revert KurukshetraFactory__InvalidCostToDefluence();

        // Create minimal proxy clone
        address clone = Clones.clone(implementation);

        // Initialize the clone with constructor parameters
        // Note: This requires Kurukshetra to have an initialize() function
        // For now, we'll use the standard constructor approach via delegatecall
        (bool success,) = clone.call(
            abi.encodeWithSignature(
                "initialize(uint256,uint256,address,address,address,uint256,uint8)",
                _costToInfluence,
                _costToDefluence,
                i_rannTokenAddress,
                i_nearAiPublicKey,
                i_yodhaNFTCollection,
                _betAmount,
                uint8(_ranking)
            )
        );

        if (!success) revert KurukshetraFactory__NotInitialized();

        arenas.push(clone);
        isArena[clone] = true;
        arenaRankings[clone] = _ranking;

        emit NewArenaCreated(clone, _ranking, _costToInfluence, _costToDefluence, _betAmount);
        return clone;
    }

    /**
     * @notice Update winnings for a Yodha NFT (called by arenas)
     */
    function updateWinnings(uint256 _yodhaNFTId, uint256 _amount) external onlyArenas {
        IYodhaNFT(i_yodhaNFTCollection).increaseWinnings(_yodhaNFTId, _amount);
    }

    // ===== Getter Functions =====

    function getArenas() external view returns (address[] memory) {
        return arenas;
    }

    function getArenaRanking(address _arena) external view returns (IYodhaNFT.Ranking) {
        return arenaRankings[_arena];
    }

    function isArenaAddress(address _arena) external view returns (bool) {
        return isArena[_arena];
    }

    function getRannTokenAddress() external view returns (address) {
        return i_rannTokenAddress;
    }

    function getYodhaNFTCollection() external view returns (address) {
        return i_yodhaNFTCollection;
    }

    function getArenasOfARanking(IYodhaNFT.Ranking _ranking) external view returns (address[] memory) {
        uint256 count;
        uint256 len = arenas.length;

        for (uint256 i; i < len;) {
            if (arenaRankings[arenas[i]] == _ranking) ++count;
            unchecked { ++i; }
        }

        address[] memory rankedArenas = new address[](count);
        uint256 index;

        for (uint256 i; i < len;) {
            if (arenaRankings[arenas[i]] == _ranking) {
                rankedArenas[index] = arenas[i];
                unchecked { ++index; }
            }
            unchecked { ++i; }
        }

        return rankedArenas;
    }
}
