const { Web3 } = require("web3");
const fs = require("fs");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "..", ".env") });
const web3 = new Web3("http://127.0.0.1:8545");
const contractPath = path.join(__dirname, "..", "build", "contracts", "CertRegistry.json");
const contractJson = JSON.parse(fs.readFileSync(contractPath, "utf8"));
const contractAddr = process.env.CONTRACT_ADDRESS; // Địa chỉ hợp đồng từ biến môi trường
const contract = new web3.eth.Contract(contractJson.abi, contractAddr);

async function revoke() {
    try {
        const accounts = await web3.eth.getAccounts();
        
        // ĐỌC FILE CERT ĐỂ LẤY HASH MỚI NHẤT (0xbb77...) TỰ ĐỘNG
        const certFile = path.join(__dirname, "clientA_cert.pem");
        const certPem = fs.readFileSync(certFile, "utf8");
        const certHash = web3.utils.sha3(certPem);

        console.log("--- GIAI ĐOẠN 3: THU HỒI CHỨNG CHỈ ---");
        console.log("Đang thu hồi mã Hash:", certHash);
        
        await contract.methods.revokeCertificate(certHash).send({ 
            from: accounts[0], 
            gas: 500000 
        });
        
        console.log("✅ THU HỒI THÀNH CÔNG!");
    } catch (error) {
        console.log("❌ Lỗi:", error.message);
    }
}

// QUAN TRỌNG: Phải có dòng này để kích hoạt hàm chạy
revoke();
