"use client"

import { useState, useRef } from "react"
import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Upload, FileOutput, AlertCircle } from "lucide-react"
import { toast } from "sonner"

export default function PowerPointToPdfPage() {
  const [file, setFile] = useState(null)
  const fileInputRef = useRef(null)

  const handleFile = (e) => {
    const f = e.target.files?.[0]
    if (!f) return
    if (!f.name.toLowerCase().endsWith('.pptx')) return toast.error("Please choose a PPTX file")
    setFile(f)
  }

  const convert = () => {
    if (!file) return toast.error("Upload a PPTX first")
    toast.info("PowerPoint → PDF: backend endpoint not implemented yet.")
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <div className="container mx-auto p-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight">PowerPoint to PDF</h1>
            <p className="text-muted-foreground">Convert PPTX presentations to PDF files.</p>
          </div>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Upload className="h-5 w-5"/> Upload PPTX</CardTitle>
              <CardDescription>Select a PowerPoint file to convert to PDF.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                <Upload className="mx-auto h-10 w-10 text-muted-foreground mb-3" />
                <p className="text-sm text-muted-foreground mb-3">Click to choose a PPTX file</p>
                <Button variant="outline">Choose PPTX</Button>
                <input ref={fileInputRef} type="file" accept=".pptx" onChange={handleFile} className="hidden" />
              </div>
              {file && (
                <p className="mt-3 text-sm">Selected: <span className="font-medium">{file.name}</span></p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><FileOutput className="h-5 w-5"/> Convert</CardTitle>
              <CardDescription>Convert your presentation to a PDF.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={convert} disabled={!file}>Convert to PDF</Button>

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
