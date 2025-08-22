"use client"

import { useState, useRef } from "react"
import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Upload, FileOutput, AlertCircle } from "lucide-react"
import { toast } from "sonner"

export default function JpgToPdfPage() {
  const [files, setFiles] = useState([])
  const fileInputRef = useRef(null)

  const handleFiles = (e) => {
    const selected = Array.from(e.target.files || [])
    const onlyImages = selected.filter(f => /\.(jpe?g|png)$/i.test(f.name))
    if (onlyImages.length !== selected.length) toast.warning("Only JPG/PNG accepted; others ignored")
    setFiles(prev => [...prev, ...onlyImages])
  }

  const clear = () => setFiles([])

  const convert = () => {
    if (files.length === 0) return toast.error("Add at least one image")
    toast.info("Images → PDF: backend endpoint not implemented yet.")
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <div className="container mx-auto p-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight">JPG to PDF</h1>
            <p className="text-muted-foreground">Convert JPG/PNG images to a single PDF file.</p>
          </div>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Upload className="h-5 w-5"/> Upload Images</CardTitle>
              <CardDescription>Select one or more images to combine into a PDF.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                <Upload className="mx-auto h-10 w-10 text-muted-foreground mb-3" />
                <p className="text-sm text-muted-foreground mb-3">Click to choose images</p>
                <Button variant="outline">Choose Images</Button>
                <input ref={fileInputRef} type="file" accept=".jpg,.jpeg,.png" multiple onChange={handleFiles} className="hidden" />
              </div>
              {files.length > 0 && (
                <div className="mt-3 text-sm flex items-center justify-between">
                  <p>{files.length} image(s) selected</p>
                  <Button variant="outline" size="sm" onClick={clear}>Clear</Button>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><FileOutput className="h-5 w-5"/> Convert</CardTitle>
              <CardDescription>Create a PDF from your images (in selected order).</CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={convert} disabled={files.length === 0}>Convert to PDF</Button>

              <Alert className="mt-4 border-yellow-200 bg-yellow-50">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  Backend conversion endpoint is not wired yet. UI is ready; action will be enabled once the API is added.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
