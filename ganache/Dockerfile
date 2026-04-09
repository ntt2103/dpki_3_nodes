# Bước 1: Dùng hệ điều hành Nodejs tí hon (Alpine) cho nhẹ
FROM node:18-alpine

# Bước 2: Cài đặt Ganache bản dòng lệnh (CLI)
RUN npm install -g ganache

# Bước 3: Mở cổng 8545 để Windows cắm dây vào
EXPOSE 8545

# Bước 4: Lệnh chạy Ganache khi khởi động thùng sắt (Container)
# --deterministic: Để 10 ví luôn có Private Key cố định, dễ làm đồ án
CMD ["ganache", "--host", "0.0.0.0", "--port", "8545", "--accounts", "10", "--deterministic"]