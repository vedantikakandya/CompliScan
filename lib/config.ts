/**
 * Configuration management for Compliscan backend
 */

const config = {
  mongodb: {
    uri: process.env.MONGODB_URI || "mongodb://localhost:27017/compliscan",
  },
  jwt: {
    secret: process.env.JWT_SECRET || "dev-secret-key-change-in-production",
    expiresIn: "7d",
  },
  fileStorage: {
    type: process.env.FILE_STORAGE || "local",
    local: {
      uploadDir: "./uploads",
    },
    s3: {
      bucket: process.env.AWS_S3_BUCKET || "",
      region: process.env.AWS_REGION || "us-east-1",
      accessKeyId: process.env.AWS_ACCESS_KEY_ID || "",
      secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || "",
    },
  },
  environment: process.env.NODE_ENV || "development",
  apiUrl: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000",
}

export default config
