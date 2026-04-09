const { Web3 } = require("web3");
const fs = require("fs");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "..", ".env") });
const web3 = new Web3("http://127.0.0.1:8545"); // Kết nối cùng Node 1 để lấy dữ liệu
const contractPath = path.join(__dirname, "..", "build", "contracts", "CertRegistry.json");
const contractJson = JSON.parse(fs.readFileSync(contractPath, "utf8"));
const contractAddr = process.env.CONTRACT_ADDRESS; // Địa chỉ hợp đồng từ biến môi trường
const contract = new web3.eth.Contract(contractJson.abi, contractAddr);

async function verify() {
    try {
        console.log("--- GIAI ĐOẠN 2: XÁC THỰC (CLIENT B) ---");
        const certPem = fs.readFileSync(path.join(__dirname, "clientA_cert.pem"), "utf8");
        const certHash = web3.utils.sha3(certPem);

        const status = await contract.methods.verifyCertificate(certHash).call();
        const labels = ["KHÔNG TỒN TẠI", "HỢP LỆ (Valid)", "ĐÃ THU HỒI (Revoked)"];
        console.log(`🔍 Kết quả: ${labels[status] || "Lỗi"}`);
    } catch (e) { console.error("❌ Lỗi:", e.message); }
}
verify();
