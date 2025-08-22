"use client"

import { useState, useRef } from "react"
import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Upload, Download, FileText, AlertCircle, CheckCircle, XCircle } from "lucide-react"
import { toast } from "sonner"
import { getApiBaseUrl, getBaseUrl } from "@/lib/config"

export default function PdfToWordPage() {
  const [isUploading, setIsUploading] = useState(false)
  const [isConverting, setIsConverting] = useState(false)
  const [isDownloading, setIsDownloading] = useState(false)
  const [uploadedFile, setUploadedFile] = useState(null)
  const [conversionProgress, setConversionProgress] = useState(0)
  const [downloadUrl, setDownloadUrl] = useState(null)
  const [conversionStatus, setConversionStatus] = useState(null) // 'success', 'error', null
  const [errorMessage, setErrorMessage] = useState("")
  const fileInputRef = useRef(null)
  const API_BASE_URL = getApiBaseUrl()

  // Handle file upload
  const handleFileUpload = async (event) => {
    const file = event.target.files[0]
    if (!file) return

    // Validate file type
    if (!file.name.toLowerCase().endsWith('.pdf')) {
      toast.error("Please upload a PDF file")
      return
    }

    // Validate file size (50MB limit)
    if (file.size > 50 * 1024 * 1024) {
      toast.error("File size must be less than 50MB")
      return
    }

    setIsUploading(true)
    setConversionStatus(null)
    setErrorMessage("")
    setDownloadUrl(null)
    setConversionProgress(0)

    const formData = new FormData()
    formData.append('file', file)

    try {
      const response = await fetch(`${API_BASE_URL}/upload-pdf`, {
        method: 'POST',
        body: formData,
      })

      const data = await response.json()

      if (data.success) {
        setUploadedFile({
          name: file.name,
          size: file.size,
          id: data.fileId
        })
        toast.success("PDF uploaded successfully")
      } else {
        toast.error(data.error || "Failed to upload PDF")
      }
    } catch (error) {
      console.error("Upload error:", error)
      toast.error("Failed to upload PDF. Please check if the backend server is running.")
    } finally {
      setIsUploading(false)
    }
  }

  // Convert PDF to Word
  const convertPdfToWord = async () => {
    if (!uploadedFile) {
      toast.error("Please upload a PDF file first")
      return
    }

    setIsConverting(true)
    setConversionProgress(0)
    setConversionStatus(null)
    setErrorMessage("")
    setDownloadUrl(null)

    // Simulate progress updates
    const progressInterval = setInterval(() => {
      setConversionProgress(prev => {
        if (prev >= 90) {
          clearInterval(progressInterval)
          return 90
        }
        return prev + 10
      })
    }, 500)

    try {
      const response = await fetch(`${API_BASE_URL}/convert-pdf-to-word`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fileId: uploadedFile.id
        }),
      })

      clearInterval(progressInterval)
      setConversionProgress(100)

      const data = await response.json()

      if (data.success) {
        setConversionStatus('success')
        const baseUrl = API_BASE_URL.replace('/api', '')
        const fullDownloadUrl = `${baseUrl}${data.downloadUrl}`
        setDownloadUrl(fullDownloadUrl)
        toast.success("PDF converted to Word successfully!")
      } else {
        setConversionStatus('error')
        setErrorMessage(data.error || "Failed to convert PDF to Word")
        toast.error(data.error || "Failed to convert PDF to Word")
      }
    } catch (error) {
      clearInterval(progressInterval)
      setConversionStatus('error')
      setErrorMessage("Failed to convert PDF to Word")
      console.error("Conversion error:", error)
      toast.error("Failed to convert PDF to Word")
    } finally {
      setIsConverting(false)
    }
  }

  // Download converted file
  const downloadFile = async () => {
    if (!downloadUrl) {
      toast.error('No file available for download')
      return
    }

    setIsDownloading(true)
    try {
      // Add a small delay to ensure the file is fully written
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const response = await fetch(downloadUrl, {
        method: 'GET',
        headers: {
          'Accept': '*/*',
        }
      })
      
      if (!response.ok) {
        throw new Error(`Download failed: ${response.status} ${response.statusText}`)
      }
      
      const blob = await response.blob()
      
      if (blob.size === 0) {
        throw new Error('Downloaded file is empty')
      }
      
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = uploadedFile.name.replace('.pdf', '.docx')
      link.style.display = 'none'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
      
      toast.success('Word document downloaded successfully!')
    } catch (error) {
      console.error('Download error:', error)
      toast.error(`Failed to download file: ${error.message}`)
    } finally {
      setIsDownloading(false)
    }
  }

  // Reset the form
  const resetForm = () => {
    setUploadedFile(null)
    setConversionStatus(null)
    setErrorMessage("")
    setDownloadUrl(null)
    setConversionProgress(0)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <div className="container mx-auto p-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight">PDF to Word Converter</h1>
            <p className="text-muted-foreground">
              Convert your PDF files to editable Word documents with high accuracy.
            </p>
          </div>

          {/* File Upload Section */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="h-5 w-5" />
                Upload PDF File
              </CardTitle>
              <CardDescription>
                Upload a PDF file to convert it to a Word document. Maximum file size: 50MB.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {!uploadedFile ? (
                <div 
                  className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                  <p className="text-sm text-muted-foreground mb-4">
                    {isUploading ? "Uploading..." : "Click to upload a PDF file"}
                  </p>
                  <Button disabled={isUploading} variant="outline">
                    {isUploading ? "Uploading..." : "Choose PDF File"}
                  </Button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </div>
              ) : (
                <div className="p-4 border rounded-lg bg-green-50">
                  <div className="flex items-center gap-3">
                    <FileText className="h-8 w-8 text-green-600" />
                    <div className="flex-1">
                      <p className="font-medium text-green-800">{uploadedFile.name}</p>
                      <p className="text-sm text-green-600">
                        {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                    <Button variant="outline" size="sm" onClick={resetForm}>
                      Remove
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Conversion Section */}
          {uploadedFile && (
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Convert to Word
                </CardTitle>
                <CardDescription>
                  Convert your PDF to an editable Word document.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Progress Bar */}
                  {isConverting && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Converting PDF to Word...</span>
                        <span>{conversionProgress}%</span>
                      </div>
                      <Progress value={conversionProgress} className="w-full" />
                    </div>
                  )}

                  {/* Status Messages */}
                  {conversionStatus === 'success' && (
                    <Alert className="border-green-200 bg-green-50">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <AlertDescription className="text-green-800">
                        PDF successfully converted to Word document!
                      </AlertDescription>
                    </Alert>
                  )}

                  {conversionStatus === 'error' && (
                    <Alert className="border-red-200 bg-red-50">
                      <XCircle className="h-4 w-4 text-red-600" />
                      <AlertDescription className="text-red-800">
                        {errorMessage || "Failed to convert PDF to Word"}
                      </AlertDescription>
                    </Alert>
                  )}

                  {/* Action Buttons */}
                  <div className="flex gap-4">
                    {!isConverting && !downloadUrl && (
                      <Button 
                        onClick={convertPdfToWord}
                        disabled={!uploadedFile}
                        className="flex-1"
                      >
                        Convert to Word
                      </Button>
                    )}

                    {downloadUrl && (
                      <Button 
                        onClick={downloadFile}
                        disabled={isDownloading}
                        className="flex-1"
                      >
                        <Download className="h-4 w-4 mr-2" />
                        {isDownloading ? "Downloading..." : "Download Word Document"}
                      </Button>
                    )}

                    {conversionStatus && (
                      <Button 
                        variant="outline"
                        onClick={resetForm}
                      >
                        Convert Another File
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Information Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5" />
                About PDF to Word Conversion
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 text-sm text-muted-foreground">
                                 <div>
                   <h4 className="font-medium text-foreground mb-2">What you can convert:</h4>
                   <ul className="list-disc list-inside space-y-1 ml-4">
                     <li>Text-based PDFs with clear formatting</li>
                     <li>Documents with tables and lists</li>
                     <li>PDFs with images and graphics</li>
                     <li>Multi-page documents</li>
                     <li>Documents with headers and footers</li>
                   </ul>
                 </div>
                 
                 <div>
                   <h4 className="font-medium text-foreground mb-2">Enhanced conversion features:</h4>
                   <ul className="list-disc list-inside space-y-1 ml-4">
                     <li><strong>LibreOffice:</strong> Best fidelity - preserves headers, footers, tables, and formatting</li>
                     <li><strong>pdf2docx:</strong> Good table preservation and structure</li>
                     <li><strong>Enhanced text extraction:</strong> Fallback with improved formatting detection</li>
                     <li><strong>Automatic method selection:</strong> Uses the best available conversion method</li>
                   </ul>
                 </div>

                <div>
                  <h4 className="font-medium text-foreground mb-2">Limitations:</h4>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>Complex layouts may need manual adjustment</li>
                    <li>Handwritten text cannot be converted</li>
                    <li>Some advanced formatting may be simplified</li>
                    <li>Password-protected PDFs cannot be converted</li>
                  </ul>
                </div>

                <Alert>
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    <strong>Privacy:</strong> Your files are processed securely and automatically deleted after conversion.
                  </AlertDescription>
                </Alert>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
