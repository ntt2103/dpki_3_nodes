equire("web3");

// 1. TỰ ĐỘNG XÁC ĐỊNH ĐƯỜNG DẪN FILE JSON (Chuẩn Windows)
const contractPath = path.join(__dirname, "..", "build", "contracts", "CertRegistry.json");

if (!fs.existsSync(contractPath)) {
    console.error("❌ Không tìm thấy file ABI tại:", contractPath);
    process.exit(1);
}

const contractJson = JSON.parse(fs.readFileSync(contractPath, "utf8"));

// 2. KẾT NỐI VỚI NODE 2 (Cổng 8546) để chứng minh tính phi tập trung
const web3 = new Web3("http://127.0.0.1:8546");
// 3. ĐỊA CHỈ CONTRACT CỦA NODE 2 (Lưu ý: dùng địa chỉ 0xe78... của Node 2)
const contractAddr = "0xe78A0F7E598Cc8b0Bb87894B0F60dD2a88d6a8Ab";
const contract = new web3.eth.Contract(contractJson.abi, contractAddr);

async function verifyProcess() {
    try {