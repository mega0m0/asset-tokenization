"use strict";
var chai = require("chai");
const BN = web3.utils.BN;
chai.use(require("chai-bn")(BN));

var chaiAsPromised = require("chai-as-promised");
chai.use(chaiAsPromised);

console.log("DEBUG setupchai.js -> typeof chai:", typeof chai, "| typeof chai.expect:", typeof chai.expect);

module.exports = chai;