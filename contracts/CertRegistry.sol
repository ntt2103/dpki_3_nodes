// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract CertRegistry {
    enum Status { NotFound, Valid, Revoked }

    struct Certificate {
        string certHash;      // Hash của file X.509 (.pem)
        string subject;       // Tên chủ thể (ví dụ: CN=ClientA)
        string publicKey;     // Public Key trích xuất từ X.509
        Status status;        // Trạng thái: Valid/Revoked
        address owner;        // Địa chỉ ví của người đăng ký
        uint256 timestamp;    // Thời điểm ghi nhận
    }

    mapping(string => Certificate) private certificates;

    // Giai đoạn 1: Đăng ký (Register)
    function registerCertificate(
        string memory _hash, 
        string memory _subject, 
        string memory _pubKey
    ) public {
        require(certificates[_hash].status == Status.NotFound, "Certificate already exists!");
        
        certificates[_hash] = Certificate({
            certHash: _hash,
            subject: _subject,
            publicKey: _pubKey,
            status: Status.Valid,
            owner: msg.sender,
            timestamp: block.timestamp
        });
    }

    // Giai đoạn 2: Kiểm tra (Verify)
    function verifyCertificate(string memory _hash) public view returns (Status) {
        return certificates[_hash].status;
    }

    // Giai đoạn 3: Thu hồi (Revoke)
    function revokeCertificate(string memory _hash) public {
        require(certificates[_hash].owner == msg.sender, "Only owner can revoke!");
        certificates[_hash].status = Status.Revoked;
    }
}