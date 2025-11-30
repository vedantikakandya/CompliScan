/**
 * Seed script to populate database with sample rules
 * Run with: npm run seed
 */

import { connectDB, disconnectDB } from "@/lib/db"
import Rule from "@/models/Rule"
import User from "@/models/User"
import bcrypt from "bcryptjs"

const SAMPLE_RULES = [
  {
    key: "GST_INVOICE_BASICS",
    title: "GST Invoice must include mandatory fields",
    category: "GST",
    type: "deterministic",
    data: {
      required_fields: ["supplier_gstin", "invoice_number", "invoice_date", "hsn_code", "taxable_value", "tax_breakup"],
    },
    severity: "high",
  },
  {
    key: "GST_INVOICE_SERIAL",
    title: "Invoice numbers must be in serial order",
    category: "GST",
    type: "deterministic",
    data: {
      required_fields: ["invoice_number", "invoice_date"],
    },
    severity: "medium",
  },
  {
    key: "FSSAI_FOOD_LABEL",
    title: "Food products must have FSSAI registration number",
    category: "FSSAI",
    type: "deterministic",
    data: {
      required_fields: ["fssai_registration", "product_name", "manufacturer_address"],
    },
    severity: "high",
  },
  {
    key: "LABOUR_EMPLOYEE_RECORD",
    title: "Employee records must have basic compliance fields",
    category: "Labour",
    type: "deterministic",
    data: {
      required_fields: ["employee_name", "employee_id", "department", "joining_date"],
    },
    severity: "medium",
  },
  {
    key: "FIRE_SAFETY_CERTIFICATE",
    title: "Fire safety certificate must be current",
    category: "Fire Safety",
    type: "deterministic",
    data: {
      required_fields: ["certificate_number", "issue_date", "expiry_date"],
    },
    severity: "high",
  },
  {
    key: "LICENSING_VALIDITY",
    title: "Business license must be valid and not expired",
    category: "Licensing",
    type: "deterministic",
    data: {
      required_fields: ["license_number", "issue_date", "expiry_date"],
    },
    severity: "high",
  },
  {
    key: "ENV_COMPLIANCE_AUDIT",
    title: "Environmental compliance audit report required",
    category: "Environmental",
    type: "deterministic",
    data: {
      required_fields: ["audit_date", "auditor_name", "compliance_status"],
    },
    severity: "medium",
  },
  {
    key: "BANKING_RECONCILIATION",
    title: "Bank statements must be reconciled monthly",
    category: "Banking",
    type: "deterministic",
    data: {
      required_fields: ["statement_date", "opening_balance", "closing_balance"],
    },
    severity: "medium",
  },
]

const SAMPLE_ADMIN = {
  name: "Admin User",
  email: "admin@compliscan.com",
  password: "AdminPassword123",
  role: "admin",
}

async function seed() {
  try {
    console.log("[SEED] Connecting to database...")
    await connectDB()

    console.log("[SEED] Clearing existing data...")
    await Rule.deleteMany({})
    await User.deleteMany({})

    console.log("[SEED] Inserting sample rules...")
    const insertedRules = await Rule.insertMany(SAMPLE_RULES)
    console.log(`[SEED] Inserted ${insertedRules.length} rules`)

    console.log("[SEED] Creating admin user...")
    const passwordHash = await bcrypt.hash(SAMPLE_ADMIN.password, 10)
    const adminUser = new User({
      name: SAMPLE_ADMIN.name,
      email: SAMPLE_ADMIN.email,
      passwordHash,
      role: SAMPLE_ADMIN.role,
    })
    await adminUser.save()
    console.log(`[SEED] Admin user created: ${SAMPLE_ADMIN.email}`)

    console.log("[SEED] Seed completed successfully!")
    console.log("\nYou can now login with:")
    console.log(`Email: ${SAMPLE_ADMIN.email}`)
    console.log(`Password: ${SAMPLE_ADMIN.password}`)

    await disconnectDB()
  } catch (error) {
    console.error("[SEED] Error:", error)
    process.exit(1)
  }
}

seed()
