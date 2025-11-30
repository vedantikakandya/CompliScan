/**
 * MongoDB connection utility
 * Implements singleton pattern to prevent multiple connections
 */

import mongoose from "mongoose"
import config from "./config"

let isConnected = false

export async function connectDB() {
  if (isConnected) {
    console.log("[DB] Using existing database connection")
    return
  }

  try {
    console.log("[DB] Connecting to MongoDB...")
    await mongoose.connect(config.mongodb.uri)
    isConnected = true
    console.log("[DB] Connected to MongoDB")
  } catch (error) {
    console.error("[DB] Failed to connect to MongoDB:", error)
    throw error
  }
}

export async function disconnectDB() {
  if (!isConnected) {
    return
  }

  try {
    await mongoose.disconnect()
    isConnected = false
    console.log("[DB] Disconnected from MongoDB")
  } catch (error) {
    console.error("[DB] Failed to disconnect:", error)
    throw error
  }
}

export function getConnection() {
  return mongoose.connection
}
