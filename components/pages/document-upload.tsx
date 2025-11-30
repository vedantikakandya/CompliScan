"use client"

import type React from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Upload, File, CheckCircle, AlertCircle } from "lucide-react"
import { useState, useRef } from "react"
import apiClient from "@/lib/api-client"

interface UploadedFile {
  id: string
  name: string
  status: "processing" | "processed" | "error"
  fields: string[]
  violations?: Array<{ title: string; severity: string }>
  score?: number
}

export function DocumentUpload() {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([])
  const [isUploading, setIsUploading] = useState(false)
  const [error, setError] = useState("")
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return

    setError("")
    setIsUploading(true)

    for (let i = 0; i < files.length; i++) {
      const file = files[i]
      const fileId = `${Date.now()}-${i}`

      // Add file to list with processing status
      const newFile: UploadedFile = {
        id: fileId,
        name: file.name,
        status: "processing",
        fields: [],
      }
      setUploadedFiles((prev) => [newFile, ...prev])

      try {
        const formData = new FormData()
        formData.append("file", file)

        const response = await apiClient.post("/api/document/scan", formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        })

        const result = response.data.data

        // Update file with results
        setUploadedFiles((prev) =>
          prev.map((f) =>
            f.id === fileId
              ? {
                  ...f,
                  status: "processed",
                  fields: Object.entries(result.extracted || {})
                    .slice(0, 4)
                    .map(([key, value]) => `${key}: ${value}`),
                  violations: result.violations,
                  score: result.score,
                }
              : f,
          ),
        )
      } catch (err: any) {
        console.error("[UPLOAD] Error:", err)
        setError(err.response?.data?.error || "Upload failed")
        setUploadedFiles((prev) =>
          prev.map((f) =>
            f.id === fileId
              ? {
                  ...f,
                  status: "error",
                }
              : f,
          ),
        )
      }
    }

    setIsUploading(false)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const handleDragDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    handleFileUpload(e.dataTransfer.files)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Upload Documents</h1>
        <p className="text-muted-foreground mt-1">Upload compliance documents for automatic field extraction</p>
      </div>

      {/* Upload Area */}
      <Card
        className="border-2 border-dashed border-border bg-card hover:border-primary transition-colors cursor-pointer"
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDragDrop}
      >
        <CardContent className="pt-12 pb-12">
          <div className="text-center">
            <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-semibold text-foreground mb-2">Drag and drop your documents here</h3>
            <p className="text-sm text-muted-foreground mb-4">or click to browse (PDF, Images)</p>
            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploading}
              className="px-6 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {isUploading ? "Uploading..." : "Browse Files"}
            </button>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept=".pdf,.txt,.jpg,.jpeg,.png"
              onChange={(e) => handleFileUpload(e.target.files)}
              className="hidden"
            />
          </div>
        </CardContent>
      </Card>

      {/* Error Alert */}
      {error && (
        <Card className="border-red-200 bg-red-50 dark:bg-red-900/10">
          <CardContent className="pt-4">
            <div className="flex items-center gap-2 text-red-700 dark:text-red-400">
              <AlertCircle className="w-5 h-5" />
              <span>{error}</span>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Processing Status */}
      {uploadedFiles.length > 0 && (
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle className="text-lg">Processing Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {uploadedFiles.map((file) => (
                <div
                  key={file.id}
                  className="p-4 rounded-lg border border-border bg-secondary/50 hover:bg-secondary transition-colors"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <File className="w-5 h-5 text-primary" />
                      <div>
                        <p className="font-medium text-foreground">{file.name}</p>
                        <p className="text-xs text-muted-foreground">Uploaded just now</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {file.status === "processing" && (
                        <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                      )}
                      {file.status === "processed" && (
                        <>
                          <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                          <span className="text-xs font-semibold text-green-600 dark:text-green-400">Processed</span>
                        </>
                      )}
                      {file.status === "error" && (
                        <>
                          <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400" />
                          <span className="text-xs font-semibold text-red-600 dark:text-red-400">Error</span>
                        </>
                      )}
                    </div>
                  </div>

                  {file.status === "processed" && (
                    <>
                      {file.score !== undefined && (
                        <div className="mb-3 p-2 bg-card rounded">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-medium text-muted-foreground">Compliance Score</span>
                            <span className="text-sm font-bold text-primary">{file.score}/100</span>
                          </div>
                        </div>
                      )}

                      {file.fields.length > 0 && (
                        <div className="grid grid-cols-2 gap-2">
                          {file.fields.map((field, idx) => (
                            <div key={idx} className="text-xs text-muted-foreground bg-card p-2 rounded">
                              {field}
                            </div>
                          ))}
                        </div>
                      )}

                      {file.violations && file.violations.length > 0 && (
                        <div className="mt-3 pt-3 border-t border-border">
                          <p className="text-xs font-semibold text-orange-600 dark:text-orange-400 mb-2">
                            Found {file.violations.length} violation(s)
                          </p>
                          {file.violations.slice(0, 2).map((v, idx) => (
                            <div key={idx} className="text-xs text-muted-foreground mb-1">
                              • {v.title}
                            </div>
                          ))}
                        </div>
                      )}
                    </>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
