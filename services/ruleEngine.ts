/**
 * Rule engine for compliance checking
 * Validates documents against compliance rules
 */

import Rule, { type IRule } from "@/models/Rule"

export interface RuleCheckResult {
  ruleKey: string
  title: string
  severity: "low" | "medium" | "high"
  passed: boolean
  description: string
  missingFields?: string[]
}

export class RuleEngine {
  /**
   * Get all active rules for validation
   */
  static async getRules(category?: string) {
    const query = category ? { category } : {}
    return Rule.find(query)
  }

  /**
   * Validate extracted document fields against a rule
   */
  static validateRule(rule: IRule, extracted: Record<string, any>): RuleCheckResult {
    const result: RuleCheckResult = {
      ruleKey: rule.key,
      title: rule.title,
      severity: rule.severity,
      passed: true,
      description: "",
      missingFields: [],
    }

    if (rule.type === "deterministic") {
      const requiredFields = rule.data.required_fields || []

      const missingFields = requiredFields.filter((field: string) => {
        // Support field mapping (e.g., supplier_gstin -> gstin)
        const mappedField = this.mapFieldName(field)
        return !extracted[field] && !extracted[mappedField]
      })

      if (missingFields.length > 0) {
        result.passed = false
        result.missingFields = missingFields
        result.description = `Missing required fields: ${missingFields.join(", ")}`
      } else {
        result.description = `All required fields present for ${rule.title}`
      }
    }

    return result
  }

  /**
   * Field name mapping for common compliance fields
   */
  static mapFieldName(field: string): string {
    const mapping: Record<string, string> = {
      supplier_gstin: "gstin",
      invoice_number: "invoiceNumber",
      invoice_date: "invoiceDate",
      hsn_code: "hsnCode",
      taxable_value: "taxableValue",
      tax_breakup: "taxBreakup",
    }
    return mapping[field] || field
  }

  /**
   * Calculate compliance score from violations
   */
  static calculateScore(violations: RuleCheckResult[]): number {
    let score = 100
    const severityPenalties = {
      high: 40,
      medium: 20,
      low: 10,
    }

    violations.forEach((violation) => {
      if (!violation.passed) {
        score -= severityPenalties[violation.severity]
      }
    })

    return Math.max(0, score)
  }

  /**
   * Map numeric score to severity label
   */
  static getSeverity(score: number): "low" | "medium" | "high" {
    if (score > 70) return "low"
    if (score >= 40) return "medium"
    return "high"
  }
}
