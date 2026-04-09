const { ethers } = require("ethers");
const path = require("path");
// Tự động tìm file .env ở thư mục gốc của toàn dự án
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const nodeUrls = [
  "http://127.0.0.1:8545", // Node 1
  "http://127.0.0.1:8546", // Node 2
  "http://127.0.0.1:8547"  // Node 3
];

async function check() {
  console.log("--- BẮT ĐẦU KIỂM TRA MẠNG LƯỚI 3 NODE ---");
  console.log(`🚀 Contract hiện tại trong .env: ${process.env.CONTRACT_ADDRESS || "Chưa có"}`);
  console.log("-----------------------------------------");
  
  for (let url of nodeUrls) {
    try {
      const provider = new ethers.JsonRpcProvider(url);
      const network = await provider.getNetwork();
      const blockNum = await provider.getBlockNumber();
      
      console.log(`✅ Node [${url}]:`);
      console.log(`   - Chain ID: ${network.chainId}`);
      console.log(`   - Block hiện tại: ${blockNum}`);
    } catch (err) {
      console.log(`❌ Node [${url}] LỖI: Không thể kết nối!`);
    }
  }
}

check();