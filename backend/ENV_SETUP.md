# Cấu hình biến môi trường

## Tạo file .env

Tạo file `.env` trong thư mục `backend/` với nội dung sau:

```env
# Database Configuration
MONGODB_CONNECTIONSTRING=mongodb://localhost:27017/moji_jwt_auth

# Server Configuration
PORT=5001

# Client URL for CORS
CLIENT_URL=http://localhost:5173

# JWT Secret (thay đổi thành secret key mạnh hơn trong production)
JWT_SECRET=your_super_secret_jwt_key_here_change_this_in_production
```

## Các bước thực hiện:

1. Tạo file `.env` trong thư mục `backend/`
2. Copy nội dung trên vào file `.env`
3. Thay đổi `JWT_SECRET` thành một chuỗi bí mật mạnh
4. Đảm bảo MongoDB đang chạy trên localhost:27017
5. Khởi động lại server

## Lưu ý:
- Không commit file `.env` vào git
- Sử dụng MongoDB Atlas cho production
- Thay đổi JWT_SECRET cho môi trường production
