// File: get_accounts.js
const { ethers } = require("ethers");

async function main() {
    const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");
    const accounts = await provider.listAccounts();
    
    console.log("=== DANH SÁCH VÍ TRÊN NODE 1 ===");
    accounts.forEach((acc, i) => {
        console.log(`Ví (${i}): ${acc.address}`);
    });
}

main();