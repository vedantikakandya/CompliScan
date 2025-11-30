/**
 * Request validation middleware using Joi
 */

import type Joi from "joi"
import { NextResponse } from "next/server"

export function validate(schema: Joi.ObjectSchema) {
  return async (data: any) => {
    try {
      const value = await schema.validateAsync(data, {
        abortEarly: false,
        convert: true,
      })
      return { valid: true, data: value, errors: null }
    } catch (error: any) {
      const errors = error.details.map((detail: any) => ({
        field: detail.path.join("."),
        message: detail.message,
      }))
      return { valid: false, data: null, errors }
    }
  }
}

export function validationErrorResponse(errors: any[]) {
  return NextResponse.json(
    {
      error: "Validation failed",
      details: errors,
    },
    { status: 400 },
  )
}
