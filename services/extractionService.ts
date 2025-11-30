/**
 * Document extraction service
 * Placeholder extraction for GST documents and invoices
 * Can be extended with Google Vision or Tesseract OCR
 */

export class ExtractionService {
  /**
   * Extract fields from raw text using regex patterns
   * This is a prototype implementation
   */
  static extractFromText(text: string): Record<string, any> {
    const extracted: Record<string, any> = {}

    // GST Pattern: 2 digits state code, 10 digits PAN, Z, 1 digit checksum
    const gstMatch = text.match(/\d{2}[A-Z]{5}\d{4}[A-Z]{1}[A-Z0-9]{1}/)
    if (gstMatch) {
      extracted.gstin = gstMatch[0]
    }

    // Invoice number pattern
    const invoiceMatch = text.match(/invoice[\s#]*:?\s*([A-Z0-9\-/]+)/i)
    if (invoiceMatch) {
      extracted.invoiceNumber = invoiceMatch[1]
    }

    // Date patterns (DD/MM/YYYY, DD-MM-YYYY)
    const dateMatch = text.match(/(\d{2}[-/]\d{2}[-/]\d{4})/)
    if (dateMatch) {
      extracted.invoiceDate = dateMatch[1]
    }

    // HSN Code pattern (4-8 digits)
    const hsnMatch = text.match(/hsn[\s:]*(\d{4,8})/i)
    if (hsnMatch) {
      extracted.hsnCode = hsnMatch[1]
    }

    // Amount patterns (currency with digits)
    const amountMatch = text.match(/(?:amount|total|value)[\s:]*[₹$]?\s*([\d,]+\.?\d*)/i)
    if (amountMatch) {
      extracted.taxableValue = amountMatch[1].replace(/,/g, "")
    }

    return extracted
  }

  /**
   * Extract fields from JSON object
   */
  static extractFromJSON(data: Record<string, any>): Record<string, any> {
    // Return as-is if already in expected format
    return data
  }

  /**
   * Placeholder for Google Vision API integration
   * Uncomment and configure to enable OCR
   */
  static async extractWithGoogleVision(imageBuffer: Buffer): Promise<Record<string, any>> {
    // Requires: npm install @google-cloud/vision
    // Set GOOGLE_VISION_API_KEY in .env
    console.log("[EXTRACTION] Google Vision OCR not configured. Using regex extraction instead.")
    return {}
  }

  /**
   * Placeholder for Tesseract.js integration
   * Uncomment and configure to enable OCR
   */
  static async extractWithTesseract(imageBuffer: Buffer): Promise<Record<string, any>> {
    // Requires: npm install tesseract.js
    console.log("[EXTRACTION] Tesseract OCR not configured. Using regex extraction instead.")
    return {}
  }
}
