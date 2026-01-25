// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract HelloBlockchain {
    string public message;

    constructor(string memory _message) {
        message = _message;
    }

    function setMessage(string memory _message) public {
        message = _message;
    }
}
