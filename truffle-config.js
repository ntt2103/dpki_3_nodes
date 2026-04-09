module.exports = {
  networks: {
    // Node 1 (Cổng mặc định 8545)
    node1: {
      host: "127.0.0.1",
      port: 8545,
      network_id: "*", // Kết nối với bất kỳ network ID nào
      gas: 5000000,    // Giới hạn gas cho mỗi giao dịch
    },

    // Node 2 (Cổng 8546)
    node2: {
      host: "127.0.0.1",
      port: 8546,
      network_id: "*",
      gas: 5000000,
    },

    // Node 3 (Cổng 8547)
    node3: {
      host: "127.0.0.1",
      port: 8547,
      network_id: "*",
      gas: 5000000,
    },

    // Giữ lại development để tương thích với các lệnh mặc định
    development: {
      host: "127.0.0.1",
      port: 8545,
      network_id: "*",
    },
  },

  // Cấu hình trình biên dịch Solidity
  compilers: {
    solc: {
      version: "0.8.19",    // Phiên bản khớp với file CertRegistry.sol
      settings: {          // Tối ưu hóa mã nguồn
        optimizer: {
          enabled: true,
          runs: 200
        }
      }
    }
  },

  // Thư mục chứa file build (mặc định là ./build/contracts)
  // Bạn có thể giữ nguyên để Client dễ dàng require tới
};