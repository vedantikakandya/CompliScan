/**
 * JWT authentication middleware
 * Protects routes requiring authentication
 */

import { type NextRequest, NextResponse } from "next/server"
import jwt from "jsonwebtoken"
import config from "@/lib/config"

export interface AuthRequest extends NextRequest {
  userId?: string
  userRole?: "user" | "admin"
}

export function withAuth(handler: (req: AuthRequest) => Promise<NextResponse>) {
  return async (req: AuthRequest) => {
    try {
      const token = req.headers.get("authorization")?.split(" ")[1]

      if (!token) {
        return NextResponse.json({ error: "Missing authorization token" }, { status: 401 })
      }

      const decoded = jwt.verify(token, config.jwt.secret) as { userId: string; role: "user" | "admin" }
      req.userId = decoded.userId
      req.userRole = decoded.role

      return handler(req)
    } catch (error) {
      console.error("[AUTH] Token verification failed:", error)
      return NextResponse.json({ error: "Invalid token" }, { status: 401 })
    }
  }
}

export function withAdminAuth(handler: (req: AuthRequest) => Promise<NextResponse>) {
  return withAuth(async (req: AuthRequest) => {
    if (req.userRole !== "admin") {
      return NextResponse.json({ error: "Admin access required" }, { status: 403 })
    }

    return handler(req)
  })
}
