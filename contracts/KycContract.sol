// SPDX-License-Identifier: MIT
pragma solidity ^0.6.2;

import "@openzeppelin/contracts/access/Ownable.sol";

contract KycContract is Ownable {
    mapping(address => bool) public kycCompleted;

    function setKycCompleted(address _addr) public onlyOwner {
        kycCompleted[_addr] = true;
    }

    function setKycRevoked(address _addr) public onlyOwner {
        kycCompleted[_addr] = false;
    }
}