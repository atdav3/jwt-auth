# 🔐 JWT Authentication System

Hệ thống xác thực người dùng hoàn chỉnh sử dụng JWT (JSON Web Token) với kiến trúc Full-Stack: React + TypeScript (Frontend) và Node.js + Express + MongoDB (Backend).

## ✨ Tính năng

### 🔑 Xác thực người dùng
- ✅ **Đăng ký tài khoản** - Tạo tài khoản mới với validation đầy đủ
- ✅ **Đăng nhập** - Xác thực người dùng với username/password
- ✅ **Đăng xuất** - Xóa session và token
- ✅ **Refresh Token** - Tự động làm mới Access Token khi hết hạn
- ✅ **Protected Routes** - Bảo vệ các route cần xác thực

### 🛡️ Bảo mật
- 🔒 Mã hóa password bằng **bcrypt** (salt rounds: 10)
- 🔒 **Access Token** (JWT) - Thời gian sống ngắn (30 phút)
- 🔒 **Refresh Token** - Lưu trong database, thời gian sống dài (14 ngày)
- 🔒 HTTP-only Cookie cho Refresh Token
- 🔒 CORS được cấu hình đúng cách
- 🔒 Middleware bảo vệ routes

## 🏗️ Kiến trúc

```
Moji_JWT_Auth-main/
├── backend/          # Node.js + Express + MongoDB
│   ├── src/
│   │   ├── controllers/   # Xử lý logic nghiệp vụ
│   │   ├── models/        # Mongoose schemas
│   │   ├── routes/        # API routes
│   │   ├── middlewares/   # Auth middleware
│   │   └── libs/          # Database connection
│   └── package.json
│
└── frontend/         # React + TypeScript + Vite
    ├── src/
    │   ├── components/    # React components
    │   ├── pages/         # Page components
    │   ├── services/      # API services
    │   ├── stores/        # Zustand state management
    │   └── types/         # TypeScript types
    └── package.json
```

## 🚀 Cài đặt và Chạy

### Yêu cầu hệ thống
- **Node.js** >= 18.x
- **MongoDB** >= 6.x (hoặc MongoDB Atlas)
- **npm** hoặc **yarn**

### Backend Setup

1. **Di chuyển vào thư mục backend:**
```bash
cd backend
```

2. **Cài đặt dependencies:**
```bash
npm install
```

3. **Tạo file `.env`:**
```bash
# Tạo file .env trong thư mục backend/
MONGODB_CONNECTIONSTRING=mongodb://localhost:27017/moji_jwt_auth
PORT=5001
CLIENT_URL=http://localhost:5173
ACCESS_TOKEN_SECRET=your_super_secret_access_token_key_here
JWT_SECRET=your_super_secret_jwt_key_here
```

4. **Chạy server:**
```bash
# Development mode (với nodemon)
npm run dev

# Production mode
npm start
```

Server sẽ chạy tại: `http://localhost:5001`

### Frontend Setup

1. **Di chuyển vào thư mục frontend:**
```bash
cd frontend
```

2. **Cài đặt dependencies:**
```bash
npm install
```

3. **Chạy development server:**
```bash
npm run dev
```

Frontend sẽ chạy tại: `http://localhost:5173`

4. **Build cho production:**
```bash
npm run build
```

## 📡 API Endpoints

### Public Routes (Không cần xác thực)

| Method | Endpoint | Mô tả |
|--------|----------|-------|
| POST | `/api/auth/signup` | Đăng ký tài khoản mới |
| POST | `/api/auth/signin` | Đăng nhập |
| POST | `/api/auth/refresh` | Làm mới Access Token |
| POST | `/api/auth/signout` | Đăng xuất |

### Protected Routes (Cần xác thực)

| Method | Endpoint | Mô tả |
|--------|----------|-------|
| GET | `/api/users/me` | Lấy thông tin user hiện tại |

### Request/Response Examples

#### Đăng ký
```http
POST /api/auth/signup
Content-Type: application/json

{
  "username": "john_doe",
  "password": "securePassword123",
  "email": "john@example.com",
  "firstName": "John",
  "lastName": "Doe"
}
```

#### Đăng nhập
```http
POST /api/auth/signin
Content-Type: application/json

{
  "username": "john_doe",
  "password": "securePassword123"
}
```

**Response:**
```json
{
  "message": "User John Doe đã logged in!",
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

#### Lấy thông tin user (Protected)
```http
GET /api/users/me
Authorization: Bearer <access_token>
```

## 🛠️ Công nghệ sử dụng

### Backend
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM cho MongoDB
- **JWT** (jsonwebtoken) - Xác thực token
- **bcrypt** - Mã hóa password
- **cookie-parser** - Xử lý cookies
- **cors** - Cross-Origin Resource Sharing
- **dotenv** - Quản lý biến môi trường

### Frontend
- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **React Router** - Routing
- **Zustand** - State management
- **Axios** - HTTP client
- **React Hook Form** - Form handling
- **Zod** - Schema validation
- **Tailwind CSS** - Styling
- **Sonner** - Toast notifications

## 🔐 Luồng xác thực

1. **Đăng nhập:**
   - User gửi username/password
   - Server xác thực và tạo:
     - Access Token (JWT, 30 phút)
     - Refresh Token (random string, 14 ngày)
   - Refresh Token được lưu trong HTTP-only cookie
   - Access Token được trả về trong response body

2. **Truy cập Protected Routes:**
   - Client gửi Access Token trong header: `Authorization: Bearer <token>`
   - Middleware xác thực token
   - Nếu hợp lệ, cho phép truy cập

3. **Refresh Token:**
   - Khi Access Token hết hạn, client gọi `/api/auth/refresh`
   - Server kiểm tra Refresh Token trong cookie
   - Nếu hợp lệ, tạo Access Token mới

4. **Đăng xuất:**
   - Xóa Refresh Token khỏi database
   - Xóa cookie
   - Xóa state trên client

## 📁 Cấu trúc thư mục chi tiết

### Backend
```
backend/
├── src/
│   ├── controllers/
│   │   ├── authController.js    # Xử lý signup, signin, signout, refresh
│   │   └── userController.js    # Xử lý user operations
│   ├── models/
│   │   ├── User.js              # User schema
│   │   └── Session.js           # Session schema (refresh tokens)
│   ├── routes/
│   │   ├── authRoute.js         # Auth routes
│   │   └── userRoute.js         # User routes
│   ├── middlewares/
│   │   └── authMiddleware.js    # JWT verification middleware
│   ├── libs/
│   │   └── db.js                # MongoDB connection
│   └── server.js                # Entry point
├── .env                         # Environment variables (không commit)
├── .env.example                 # Environment variables template
└── package.json
```

### Frontend
```
frontend/
├── src/
│   ├── components/
│   │   ├── auth/
│   │   │   ├── signin-form.tsx      # Form đăng nhập
│   │   │   ├── signup-form.tsx      # Form đăng ký
│   │   │   ├── ProtectedRoute.tsx   # Route protection
│   │   │   └── Logout.tsx           # Component đăng xuất
│   │   └── ui/                      # UI components (shadcn/ui)
│   ├── pages/
│   │   ├── SignInPage.tsx           # Trang đăng nhập
│   │   ├── SignUpPage.tsx           # Trang đăng ký
│   │   └── ChatAppPage.tsx          # Trang chính (protected)
│   ├── services/
│   │   └── authService.ts           # API service layer
│   ├── stores/
│   │   └── useAuthStore.ts          # Zustand auth store
│   ├── types/
│   │   ├── user.ts                  # User types
│   │   └── store.ts                 # Store types
│   ├── lib/
│   │   ├── axios.ts                 # Axios instance
│   │   └── utils.ts                 # Utility functions
│   └── App.tsx                      # Main app component
└── package.json
```

## 🔒 Bảo mật

### Best Practices đã áp dụng:
- ✅ Password được hash bằng bcrypt (salt rounds: 10)
- ✅ Access Token có thời gian sống ngắn (30 phút)
- ✅ Refresh Token lưu trong database, không trong localStorage
- ✅ HTTP-only cookies cho Refresh Token (chống XSS)
- ✅ Secure flag cho cookies (HTTPS)
- ✅ SameSite: none cho cross-origin
- ✅ CORS được cấu hình đúng cách
- ✅ Environment variables cho secrets
- ✅ `.env` được ignore trong git

### Lưu ý bảo mật:
- ⚠️ Thay đổi `JWT_SECRET` và `ACCESS_TOKEN_SECRET` trong production
- ⚠️ Sử dụng HTTPS trong production
- ⚠️ Cấu hình MongoDB authentication
- ⚠️ Sử dụng MongoDB Atlas cho production
- ⚠️ Cấu hình firewall cho database

## 📝 Environment Variables

### Backend (.env)
```env
# Database
MONGODB_CONNECTIONSTRING=mongodb://localhost:27017/moji_jwt_auth

# Server
PORT=5001

# Client
CLIENT_URL=http://localhost:5173

# JWT Secrets (THAY ĐỔI TRONG PRODUCTION!)
ACCESS_TOKEN_SECRET=your_super_secret_access_token_key_here
JWT_SECRET=your_super_secret_jwt_key_here
```

## 🧪 Testing

### Test API với cURL:

**Đăng ký:**
```bash
curl -X POST http://localhost:5001/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "password": "testpass123",
    "email": "test@example.com",
    "firstName": "Test",
    "lastName": "User"
  }'
```

**Đăng nhập:**
```bash
curl -X POST http://localhost:5001/api/auth/signin \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "password": "testpass123"
  }' \
  -c cookies.txt
```

## 📄 License

ISC

## 👤 Author

atdav3

## 🙏 Acknowledgments

- JWT authentication best practices
- React + TypeScript best practices
- MongoDB + Express.js patterns

---

⭐ Nếu dự án này hữu ích, hãy cho một star!

