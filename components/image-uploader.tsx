"use client"

import { useState, useRef, ChangeEvent, FormEvent } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2, CheckCircle2, AlertCircle, Download, Trash2 } from "lucide-react"

interface CompressedImage {
  id: string
  original: {
    name: string
    size: number
    file: File
  }
  compressed: {
    name: string
    size: number
    file: Blob
  }
  reduction: number
}

export function ImageUploader() {
  const [files, setFiles] = useState<CompressedImage[]>([])
  const [isCompressing, setIsCompressing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const compressImage = async (file: File): Promise<Blob> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()

      reader.onload = (e) => {
        const img = new Image()
        img.onload = () => {
          const canvas = document.createElement("canvas")
          const ctx = canvas.getContext("2d")

          if (!ctx) {
            reject(new Error("Cannot get canvas context"))
            return
          }

        const maxWidth = 2048
          const maxHeight = 2048
          let width = img.width
          let height = img.height

          if (width > height) {
            if (width > maxWidth) {
              height = Math.round((height * maxWidth) / width)
              width = maxWidth
            }
          } else {
            if (height > maxHeight) {
              width = Math.round((width * maxHeight) / height)
              height = maxHeight
            }
          }

          canvas.width = width
          canvas.height = height
          ctx.drawImage(img, 0, 0, width, height)

          canvas.toBlob(
            (blob) => {
              if (blob) {
                resolve(blob)
              } else {
                reject(new Error("Cannot compress image"))
              }
            },
            "image/webp",
            0.8
          )
        }
        img.onerror = () => reject(new Error("Cannot load image"))
        img.src = e.target?.result as string
      }

      reader.onerror = () => reject(new Error("Cannot read file"))
      reader.readAsDataURL(file)
    })
  }

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files
    if (!selectedFiles || selectedFiles.length === 0) return

    setIsCompressing(true)
    setError(null)

    try {
      const newCompressed: CompressedImage[] = []

      for (let i = 0; i < selectedFiles.length; i++) {
        const file = selectedFiles[i]


        if (!file.type.startsWith("image/")) {
          setError(`${file.name} bukan file gambar`)
          continue
        }


        if (file.size > 50 * 1024 * 1024) {
          setError(`${file.name} terlalu besar (max 50MB)`)
          continue
        }

        try {
          const compressedBlob = await compressImage(file)
          const originalSize = file.size
          const compressedSize = compressedBlob.size
          const reduction = Math.round(
            ((originalSize - compressedSize) / originalSize) * 100
          )

          newCompressed.push({
            id: `${Date.now()}-${i}`,
            original: {
              name: file.name,
              size: originalSize,
              file,
            },
            compressed: {
              name: file.name.replace(/\.[^.]+$/, ".webp"),
              size: compressedSize,
              file: compressedBlob,
            },
            reduction,
          })
        } catch (err) {
          setError(`Gagal compress ${file.name}: ${(err as Error).message}`)
        }
      }

      setFiles((prev) => [...prev, ...newCompressed])
    } finally {
      setIsCompressing(false)
      if (fileInputRef.current) {
        fileInputRef.current.value = ""
      }
    }
  }

  const downloadImage = (compressed: CompressedImage) => {
    const url = URL.createObjectURL(compressed.compressed.file)
    const a = document.createElement("a")
    a.href = url
    a.download = compressed.compressed.name
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const downloadAll = async () => {
    if (files.length === 0) return

    for (const file of files) {
      downloadImage(file)
      await new Promise((resolve) => setTimeout(resolve, 500))
    }
  }

  const removeImage = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id))
  }

  const clearAll = () => {
    setFiles([])
    setError(null)
  }

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + " " + sizes[i]
  }

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <div className="space-y-4">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-2">Compress Gambar</h2>
            <p className="text-muted-foreground">
              Upload gambar JPG/PNG dan kami akan compress ke format WebP otomatis
            </p>
          </div>

          {/* Upload Area */}
          <div className="relative">
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="image/*"
              onChange={handleFileChange}
              disabled={isCompressing}
              className="absolute inset-0 opacity-0 cursor-pointer disabled:cursor-not-allowed"
            />
            <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center hover:border-slate-400 transition-colors">
              <div className="space-y-2">
                {isCompressing ? (
                  <>
                    <Loader2 className="w-8 h-8 mx-auto animate-spin text-primary" />
                    <p className="text-sm font-medium">Sedang compress gambar...</p>
                  </>
                ) : (
                  <>
                    <p className="text-sm font-medium">Drag & drop gambar di sini</p>
                    <p className="text-xs text-muted-foreground">
                      atau klik untuk browse (JPG, PNG, WebP)
                    </p>
                    <p className="text-xs text-muted-foreground">Max 50MB per file</p>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Error Alert */}
          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {/* Success Alert */}
          {files.length > 0 && !isCompressing && (
            <Alert className="bg-green-50 border-green-200">
              <CheckCircle2 className="h-4 w-4 text-green-600" />
              <AlertDescription className="text-green-800">
                {files.length} gambar berhasil di-compress
              </AlertDescription>
            </Alert>
          )}
        </div>
      </Card>

      {/* Compressed Images List */}
      {files.length > 0 && (
        <Card className="p-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Hasil Compress</h3>
              <div className="space-x-2">
                <Button
                  onClick={downloadAll}
                  size="sm"
                  className="gap-2"
                  disabled={isCompressing}
                >
                  <Download className="w-4 h-4" />
                  Download Semua
                </Button>
                <Button
                  onClick={clearAll}
                  variant="outline"
                  size="sm"
                  className="gap-2"
                >
                  <Trash2 className="w-4 h-4" />
                  Clear
                </Button>
              </div>
            </div>

            <div className="space-y-3">
              {files.map((item) => (
                <div
                  key={item.id}
                  className="border rounded-lg p-4 flex items-center justify-between hover:bg-slate-50 transition-colors"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <p className="font-medium truncate">{item.original.name}</p>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-sm text-muted-foreground">
                      <div>
                        <span className="text-xs">Original:</span>
                        <p className="font-medium">{formatBytes(item.original.size)}</p>
                      </div>
                      <div>
                        <span className="text-xs">Compressed:</span>
                        <p className="font-medium">{formatBytes(item.compressed.size)}</p>
                      </div>
                      <div>
                        <span className="text-xs">Pengurangan:</span>
                        <p className="font-medium text-green-600">{item.reduction}%</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2 ml-4">
                    <Button
                      onClick={() => downloadImage(item)}
                      size="sm"
                      variant="outline"
                      className="gap-2"
                    >
                      <Download className="w-4 h-4" />
                      Download
                    </Button>
                    <Button
                      onClick={() => removeImage(item.id)}
                      size="sm"
                      variant="ghost"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="border-t pt-4 mt-4">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-xs text-muted-foreground">Total Original</p>
                  <p className="text-lg font-semibold">
                    {formatBytes(
                      files.reduce((sum, f) => sum + f.original.size, 0)
                    )}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Total Compressed</p>
                  <p className="text-lg font-semibold">
                    {formatBytes(
                      files.reduce((sum, f) => sum + f.compressed.size, 0)
                    )}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Rata-rata Pengurangan</p>
                  <p className="text-lg font-semibold text-green-600">
                    {Math.round(
                      files.reduce((sum, f) => sum + f.reduction, 0) / files.length
                    )}
                    %
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}
