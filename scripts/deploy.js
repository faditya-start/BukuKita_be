import hre from "hardhat";

async function main() {
    const hello = await hre.ethers.deployContract("HelloBlockchain", ["Hello, Hardhat!"]);

    await hello.waitForDeployment();

    console.log(
        `HelloBlockchain deployed to ${hello.target}`
    );
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
