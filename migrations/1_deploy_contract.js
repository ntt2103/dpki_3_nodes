const CertRegistry = artifacts.require("CertRegistry");

module.exports = function (deployer) {
  // Đẩy hợp đồng lên mạng lưới
  deployer.deploy(CertRegistry);
};