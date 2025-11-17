import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_CONNECTIONSTRING || "mongodb://localhost:27017/moji_jwt_auth";
    
    if (!process.env.MONGODB_CONNECTIONSTRING) {
      console.log("⚠️  Cảnh báo: MONGODB_CONNECTIONSTRING không được định nghĩa, sử dụng giá trị mặc định:", mongoUri);
      console.log("💡 Tạo file .env với nội dung:");
      console.log("   MONGODB_CONNECTIONSTRING=mongodb://localhost:27017/moji_jwt_auth");
    }
    
    await mongoose.connect(mongoUri);
    console.log("✅ Liên kết CSDL thành công!");
  } catch (error) {
    console.log("❌ Lỗi khi kết nối CSDL:", error);
    process.exit(1);
  }
};
