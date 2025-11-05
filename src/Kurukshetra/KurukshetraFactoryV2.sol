// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Kurukshetra} from "./Kurukshetra.sol";
import {IYodhaNFT} from "../Interfaces/IYodhaNFT.sol";

/**
 * @title KurukshetraFactoryV2 - Minimal Arena Factory
 * @author Yug Agarwal
 * @dev Lightweight factory - arenas created after deployment
 * @notice Call initializeArenas() after deployment to create initial 5 arenas
 */
contract KurukshetraFactoryV2 {
    error KurukshetraFactory__InvalidAddress();
    error KurukshetraFactory__InvalidBetAmount();
    error KurukshetraFactory__InvalidCostToInfluence();
    error KurukshetraFactory__InvalidCostToDefluence();
    error KurukshetraFactory__NotArena();
    error KurukshetraFactory__AlreadyInitialized();

    address[] private arenas;
    mapping(address => bool) private isArena;
    mapping(address => IYodhaNFT.Ranking) private arenaRankings;
    address private immutable i_rannTokenAddress;
    address private immutable i_nearAiPublicKey;
    address private immutable i_yodhaNFTCollection;
    bool private initialized;

    event NewArenaCreated(address indexed arenaAddress, IYodhaNFT.Ranking indexed ranking, uint256 costToInfluence, uint256 costToDefluence, uint256 betAmount);

    modifier onlyArenas() {
        if (!isArena[msg.sender]) revert KurukshetraFactory__NotArena();
        _;
    }

    constructor(address _rannTokenAddress, address _nearAiPublicKey, address _yodhaNFTCollection) {
        if (_rannTokenAddress == address(0) || _nearAiPublicKey == address(0) || _yodhaNFTCollection == address(0)) {
            revert KurukshetraFactory__InvalidAddress();
        }
        i_rannTokenAddress = _rannTokenAddress;
        i_nearAiPublicKey = _nearAiPublicKey;
        i_yodhaNFTCollection = _yodhaNFTCollection;
    }

    /// @notice Initialize with 5 default arenas - call once after deployment
    function initializeArenas(uint256 _costToInfluence, uint256 _costToDefluence, uint256 _betAmount) external {
        if (initialized) revert KurukshetraFactory__AlreadyInitialized();
        if (_betAmount == 0) revert KurukshetraFactory__InvalidBetAmount();
        if (_costToInfluence == 0) revert KurukshetraFactory__InvalidCostToInfluence();
        if (_costToDefluence == 0) revert KurukshetraFactory__InvalidCostToDefluence();

        initialized = true;

        _createArena(_costToInfluence, _costToDefluence, _betAmount, IYodhaNFT.Ranking.UNRANKED);
        _createArena(_costToInfluence * 2, _costToDefluence * 2, _betAmount * 2, IYodhaNFT.Ranking.BRONZE);
        _createArena(_costToInfluence * 3, _costToDefluence * 3, _betAmount * 3, IYodhaNFT.Ranking.SILVER);
        _createArena(_costToInfluence * 4, _costToDefluence * 4, _betAmount * 4, IYodhaNFT.Ranking.GOLD);
        _createArena(_costToInfluence * 5, _costToDefluence * 5, _betAmount * 5, IYodhaNFT.Ranking.PLATINUM);
    }

    function _createArena(uint256 _cost, uint256 _defluence, uint256 _bet, IYodhaNFT.Ranking _rank) private {
        Kurukshetra arena = new Kurukshetra(_cost, _defluence, i_rannTokenAddress, i_nearAiPublicKey, i_yodhaNFTCollection, _bet, _rank);
        address arenaAddr = address(arena);
        arenas.push(arenaAddr);
        isArena[arenaAddr] = true;
        arenaRankings[arenaAddr] = _rank;
        emit NewArenaCreated(arenaAddr, _rank, _cost, _defluence, _bet);
    }

    function makeNewArena(uint256 _costToInfluence, uint256 _costToDefluence, uint256 _betAmount, IYodhaNFT.Ranking _ranking) external returns (address) {
        Kurukshetra newArena = new Kurukshetra(_costToInfluence, _costToDefluence, i_rannTokenAddress, i_nearAiPublicKey, i_yodhaNFTCollection, _betAmount, _ranking);
        address arenaAddr = address(newArena);
        arenas.push(arenaAddr);
        isArena[arenaAddr] = true;
        arenaRankings[arenaAddr] = _ranking;
        emit NewArenaCreated(arenaAddr, _ranking, _costToInfluence, _costToDefluence, _betAmount);
        return arenaAddr;
    }

    function updateWinnings(uint256 _yodhaNFTId, uint256 _amount) external onlyArenas {
        IYodhaNFT(i_yodhaNFTCollection).increaseWinnings(_yodhaNFTId, _amount);
    }

    function getArenas() external view returns (address[] memory) { return arenas; }
    function getArenaRanking(address _arena) external view returns (IYodhaNFT.Ranking) { return arenaRankings[_arena]; }
    function isArenaAddress(address _arena) external view returns (bool) { return isArena[_arena]; }
    function getRannTokenAddress() external view returns (address) { return i_rannTokenAddress; }
    function getYodhaNFTCollection() external view returns (address) { return i_yodhaNFTCollection; }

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
