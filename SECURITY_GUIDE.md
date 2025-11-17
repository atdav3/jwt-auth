# 🔐 Hướng dẫn Bảo mật cho Dự án JWT Auth

## ⚠️ Bảo vệ File .env

### 1. Cấu hình .gitignore
Đảm bảo file `.gitignore` có các dòng sau:

```gitignore
# Environment variables
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# Dependencies
node_modules/

# Logs
*.log
npm-debug.log*
yarn-debug.log*

# IDE
.vscode/
.idea/

# OS
.DS_Store
Thumbs.db
```

### 2. Tạo file .env.example
Tạo file `.env.example` với nội dung mẫu (không chứa giá trị thực):

```env
# Database Configuration
MONGODB_CONNECTIONSTRING=mongodb://localhost:27017/your_database_name

# Server Configuration
PORT=5001

# Client URL for CORS
CLIENT_URL=http://localhost:5173

# JWT Secret (THAY ĐỔI TRONG PRODUCTION!)
JWT_SECRET=your_super_secret_jwt_key_here_change_this_in_production
```

### 3. Khởi tạo Git Repository (nếu chưa có)

```bash
# Khởi tạo git repository
git init

# Thêm tất cả file (trừ .env)
git add .

# Commit lần đầu
git commit -m "Initial commit"

# Thêm remote repository
git remote add origin <your-repository-url>
```

### 4. Cấu hình Pre-commit Hook (Tùy chọn)

Sử dụng [dotenvx](https://dotenvx.com/precommit) để tự động kiểm tra:

```bash
# Cài đặt dotenvx
npm install -g @dotenvx/dotenvx

# Cấu hình pre-commit hook
dotenvx precommit install
```

### 5. Kiểm tra Bảo mật

```bash
# Kiểm tra file .env có bị commit không
git status

# Kiểm tra nội dung commit
git log --oneline

# Tìm kiếm file .env trong lịch sử
git log --all --full-history -- .env
```

## 🚨 Các Biện pháp Bảo mật Khác

### 1. JWT Secret Mạnh
- Sử dụng ít nhất 32 ký tự
- Bao gồm chữ hoa, chữ thường, số, ký tự đặc biệt
- Thay đổi định kỳ

### 2. Database Security
- Sử dụng MongoDB Atlas cho production
- Bật authentication cho MongoDB
- Cấu hình firewall

### 3. CORS Configuration
- Chỉ cho phép domain cụ thể
- Không sử dụng `*` trong production

### 4. Environment Variables
- Không hardcode secrets trong code
- Sử dụng biến môi trường cho tất cả config
- Tách biệt config cho dev/staging/production

## 📋 Checklist Bảo mật

- [ ] File `.env` được ignore trong `.gitignore`
- [ ] File `.env.example` tồn tại và không chứa secrets
- [ ] JWT_SECRET mạnh và unique
- [ ] Database connection string an toàn
- [ ] CORS được cấu hình đúng
- [ ] Không commit file `.env` vào git
- [ ] Sử dụng HTTPS trong production
- [ ] Cấu hình firewall cho database
