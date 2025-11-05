// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Kurukshetra} from "./Kurukshetra.sol";
import {IYodhaNFT} from "../Interfaces/IYodhaNFT.sol";

/**
 * @title KurukshetraFactory - The Arena Maker (Optimized)
 * @author Yug Agarwal
 * @dev Factory contract to create and manage battle arenas
 * @notice All core betting functionality preserved
 */
contract KurukshetraFactoryOptimized {
    error KurukshetraFactory__NotDAO();
    error KurukshetraFactory__InvalidAddress();
    error KurukshetraFactory__InvalidBetAmount();
    error KurukshetraFactory__InvalidCostToInfluence();
    error KurukshetraFactory__InvalidCostToDefluence();
    error KurukshetraFactory__NotArena();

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
        if (!isArena[msg.sender]) {
            revert KurukshetraFactory__NotArena();
        }
        _;
    }

    constructor(
        uint256 _costToInfluence,
        uint256 _costToDefluence,
        address _rannTokenAddress,
        address _nearAiPublicKey,
        address _yodhaNFTCollection,
        uint256 _betAmount
    ) {
        if (_rannTokenAddress == address(0) || _nearAiPublicKey == address(0) || _yodhaNFTCollection == address(0)) {
            revert KurukshetraFactory__InvalidAddress();
        }
        if (_betAmount == 0) revert KurukshetraFactory__InvalidBetAmount();
        if (_costToInfluence == 0) revert KurukshetraFactory__InvalidCostToInfluence();
        if (_costToDefluence == 0) revert KurukshetraFactory__InvalidCostToDefluence();

        i_rannTokenAddress = _rannTokenAddress;
        i_nearAiPublicKey = _nearAiPublicKey;
        i_yodhaNFTCollection = _yodhaNFTCollection;

        // Create 5 initial arenas for each ranking tier
        _createArena(_costToInfluence, _costToDefluence, _betAmount, IYodhaNFT.Ranking.UNRANKED);
        _createArena(_costToInfluence * 2, _costToDefluence * 2, _betAmount * 2, IYodhaNFT.Ranking.BRONZE);
        _createArena(_costToInfluence * 3, _costToDefluence * 3, _betAmount * 3, IYodhaNFT.Ranking.SILVER);
        _createArena(_costToInfluence * 4, _costToDefluence * 4, _betAmount * 4, IYodhaNFT.Ranking.GOLD);
        _createArena(_costToInfluence * 5, _costToDefluence * 5, _betAmount * 5, IYodhaNFT.Ranking.PLATINUM);
    }

    function _createArena(
        uint256 _cost,
        uint256 _defluence,
        uint256 _bet,
        IYodhaNFT.Ranking _rank
    ) private {
        Kurukshetra arena = new Kurukshetra(
            _cost,
            _defluence,
            i_rannTokenAddress,
            i_nearAiPublicKey,
            i_yodhaNFTCollection,
            _bet,
            _rank
        );
        arenas.push(address(arena));
        isArena[address(arena)] = true;
        arenaRankings[address(arena)] = _rank;
    }

    function makeNewArena(
        uint256 _costToInfluence,
        uint256 _costToDefluence,
        uint256 _betAmount,
        IYodhaNFT.Ranking _ranking
    ) external returns (address) {
        Kurukshetra newArena = new Kurukshetra(
            _costToInfluence,
            _costToDefluence,
            i_rannTokenAddress,
            i_nearAiPublicKey,
            i_yodhaNFTCollection,
            _betAmount,
            _ranking
        );

        arenas.push(address(newArena));
        isArena[address(newArena)] = true;
        arenaRankings[address(newArena)] = _ranking;

        emit NewArenaCreated(address(newArena), _ranking, _costToInfluence, _costToDefluence, _betAmount);
        return address(newArena);
    }

    function updateWinnings(uint256 _yodhaNFTId, uint256 _amount) external onlyArenas {
        IYodhaNFT(i_yodhaNFTCollection).increaseWinnings(_yodhaNFTId, _amount);
    }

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
