const MyToken = artifacts.require("MyToken");

module.exports = function (deployer) {
  const initialSupply = "1000000000000000000000000"; // 1,000,000 tokens with 18 decimals
  deployer.deploy(MyToken, initialSupply);
};
