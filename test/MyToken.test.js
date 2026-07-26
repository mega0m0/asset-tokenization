const Token = artifacts.require("MyToken");

const chai = require("./setupchai.js");
const BN = web3.utils.BN;
const expect = chai.expect;

require("dotenv").config({ path: "../.env" });

contract("MyToken test", async (accounts) => {

    const [deployerAccount, recipientAccount, anotherAccount] = accounts;

    beforeEach(async () => {
        this.myToken = await Token.new(process.env.INITIAL_TOKENS);
    });

    it("all tokens should be in my account", async () => {
        let instance = this.myToken;
        let totalSupply = await instance.totalSupply();

        return expect(await instance.balanceOf(accounts[0])).to.be.a.bignumber.equal(totalSupply);
    })

    it("is possible to send tokens between accounts", async () => {
        const sendTokens = 1;
        let instance = this.myToken;
        let totalSupply = await instance.totalSupply();

        expect(await instance.balanceOf(deployerAccount)).to.be.a.bignumber.equal(totalSupply);

        await expect(instance.transfer(recipientAccount, sendTokens)).to.eventually.be.fulfilled;

        expect(await instance.balanceOf(deployerAccount)).to.be.a.bignumber.equal(totalSupply.sub(new BN(sendTokens)));
        return expect(await instance.balanceOf(recipientAccount)).to.be.a.bignumber.equal(new BN(sendTokens));
    });

    it("is not possible to send more tokens than available in total", async () => {
        let instance = this.myToken;
        let balanceOfDeployer = await instance.balanceOf(deployerAccount);

        await expect(instance.transfer(recipientAccount, balanceOfDeployer.add(new BN(1)))).to.eventually.be.rejected;

        return expect(await instance.balanceOf(deployerAccount)).to.be.a.bignumber.equal(balanceOfDeployer);
    });
});