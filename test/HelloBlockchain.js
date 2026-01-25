import { expect } from "chai";
import hre from "hardhat";

describe("HelloBlockchain", function () {
    it("Should return the new message once it's changed", async function () {
        const HelloBlockchain = await hre.ethers.getContractFactory("HelloBlockchain");
        const hello = await HelloBlockchain.deploy("Hello, world!");
        await hello.waitForDeployment();

        expect(await hello.message()).to.equal("Hello, world!");

        const setMessageTx = await hello.setMessage("Hola, mundo!");

        // wait until the transaction is mined
        await setMessageTx.wait();

        expect(await hello.message()).to.equal("Hola, mundo!");
    });
});
