const { Web3 } = require("web3");
const forge = require("node-forge");
const fs = require("fs");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "..", ".env") });
const web3 = new Web3("http://127.0.0.1:8545"); // Dùng Node 1
const contractPath = path.join(__dirname, "..", "build", "contracts", "CertRegistry.json");
const contractJson = JSON.parse(fs.readFileSync(contractPath, "utf8"));
const contractAddr = process.env.CONTRACT_ADDRESS; // Địa chỉ hợp đồng từ biến môi trường
const contract = new web3.eth.Contract(contractJson.abi, contractAddr);

async function register() {
    try {
        const accounts = await web3.eth.getAccounts();
        console.log("--- GIAI ĐOẠN 1: ĐĂNG KÝ X.509 ---");
        
        const keys = forge.pki.rsa.generateKeyPair(2048);
        const cert = forge.pki.createCertificate();
        cert.publicKey = keys.publicKey;
        cert.setSubject([{ name: 'commonName', value: 'ClientA' }]);
        cert.sign(keys.privateKey);

        const pem = forge.pki.certificateToPem(cert);
        const certHash = web3.utils.sha3(pem);
        const pubKeyPem = forge.pki.publicKeyToPem(keys.publicKey);

        await contract.methods.registerCertificate(certHash, "CN=ClientA", pubKeyPem)
            .send({ from: accounts[0], gas: 3000000 });

        fs.writeFileSync(path.join(__dirname, "clientA_cert.pem"), pem);
        console.log("✅ Đăng ký thành công! Hash:", certHash);
    } catch (e) { console.error("❌ Lỗi:", e.message); }
}
register();
