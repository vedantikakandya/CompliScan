/**
 * Database setup and seed script
 * Creates test users and sample data
 */

import mongoose from "mongoose"
import bcrypt from "bcryptjs"
import User from "@/models/User"
import config from "@/lib/config"

async function setupDatabase() {
  try {
    console.log("[Setup] Connecting to MongoDB...")
    await mongoose.connect(config.mongodb.uri)
    console.log("[Setup] Connected to MongoDB")

    // Clear existing users (optional - remove in production)
    console.log("[Setup] Clearing existing test users...")
    await User.deleteMany({})

    // Create test user
    console.log("[Setup] Creating test user...")
    const passwordHash = await bcrypt.hash("password123", 10)
    const testUser = new User({
      name: "Test User",
      email: "test@example.com",
      passwordHash,
      role: "user",
    })
    await testUser.save()
    console.log("[Setup] Test user created: test@example.com / password123")

    // Create admin user
    console.log("[Setup] Creating admin user...")
    const adminHash = await bcrypt.hash("admin123", 10)
    const adminUser = new User({
      name: "Admin User",
      email: "admin@example.com",
      passwordHash: adminHash,
      role: "admin",
    })
    await adminUser.save()
    console.log("[Setup] Admin user created: admin@example.com / admin123")

    console.log("[Setup] Database setup complete!")
    process.exit(0)
  } catch (error) {
    console.error("[Setup] Error:", error)
    process.exit(1)
  }
}

setupDatabase()
