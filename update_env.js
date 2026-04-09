const fs = require('fs');
const path = require('path');

// Đường dẫn các file
const jsonPath = path.join(__dirname, 'build', 'contracts', 'CertRegistry.json');
const envPath = path.join(__dirname, '.env');
const htmlPath = path.join(__dirname, 'client', 'index.html');

try {
    const data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
    const networkIds = Object.keys(data.networks);
    const newAddr = data.networks[networkIds[networkIds.length - 1]].address;

    // 1. Cập nhật file .env cho các file JS backend/test
    fs.writeFileSync(envPath, `CONTRACT_ADDRESS=${newAddr}`);
    console.log(`✅ Đã lưu địa chỉ vào .env: ${newAddr}`);

    // 2. Cập nhật trực tiếp vào index.html cho giao diện Web
    if (fs.existsSync(htmlPath)) {
        let html = fs.readFileSync(htmlPath, 'utf8');
        html = html.replace(/const CONTRACT_ADDRESS = "0x[a-fA-F0-9]{40}";/g, `const CONTRACT_ADDRESS = "${newAddr}";`);
        fs.writeFileSync(htmlPath, html);
        console.log("✅ Đã cập nhật index.html thành công!");
    }
} catch (e) {
    console.error("❌ Lỗi: " + e.message);
}