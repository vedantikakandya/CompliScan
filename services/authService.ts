/**
 * Authentication service
 * Handles user signup, login, and token generation
 */

import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import User from "@/models/User"
import config from "@/lib/config"

export class AuthService {
  static async signup(name: string, email: string, password: string) {
    const existingUser = await User.findOne({ email })
    if (existingUser) {
      throw new Error("Email already registered")
    }

    const passwordHash = await bcrypt.hash(password, 10)
    const user = new User({
      name,
      email,
      passwordHash,
      role: "user",
    })

    await user.save()

    const token = this.generateToken(user._id.toString(), user.role)
    return { user: { id: user._id, email: user.email, name: user.name }, token }
  }

  static async login(email: string, password: string) {
    const user = await User.findOne({ email })
    if (!user) {
      throw new Error("Invalid email or password")
    }

    const isValid = await bcrypt.compare(password, user.passwordHash)
    if (!isValid) {
      throw new Error("Invalid email or password")
    }

    const token = this.generateToken(user._id.toString(), user.role)
    return { user: { id: user._id, email: user.email, name: user.name, role: user.role }, token }
  }

  static generateToken(userId: string, role: "user" | "admin") {
    return jwt.sign({ userId, role }, config.jwt.secret, { expiresIn: config.jwt.expiresIn })
  }
}
