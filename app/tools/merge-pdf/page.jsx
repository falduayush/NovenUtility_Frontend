"use client"

import { useState, useRef } from "react"
import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Upload, Layers, AlertCircle } from "lucide-react"
import { toast } from "sonner"

export default function MergePdfPage() {
  const [files, setFiles] = useState([])
  const fileInputRef = useRef(null)

  const handleFiles = (event) => {
    const selected = Array.from(event.target.files || [])
    const onlyPdf = selected.filter(f => f.name.toLowerCase().endsWith('.pdf'))
    if (onlyPdf.length !== selected.length) toast.warning("Non-PDF files ignored")
    setFiles(prev => [...prev, ...onlyPdf])
  }

  const removeAt = (idx) => setFiles(prev => prev.filter((_, i) => i !== idx))
  const clearAll = () => setFiles([])

  const merge = () => {
    if (files.length < 2) return toast.error("Add at least 2 PDF files")
    toast.info("Merge PDF: backend endpoint not implemented yet.")
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <div className="container mx-auto p-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight">Merge PDF</h1>
            <p className="text-muted-foreground">Combine multiple PDF files into one single document.</p>
          </div>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Upload className="h-5 w-5"/> Upload PDFs</CardTitle>
              <CardDescription>Select two or more PDF files to merge (order matters).</CardDescription>
            </CardHeader>
            <CardContent>
              <div
                className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload className="mx-auto h-10 w-10 text-muted-foreground mb-3" />
                <p className="text-sm text-muted-foreground mb-3">Click to choose PDF files</p>
                <Button variant="outline">Choose Files</Button>
                <input ref={fileInputRef} type="file" accept=".pdf" multiple onChange={handleFiles} className="hidden" />
              </div>

              {files.length > 0 && (
                <div className="mt-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground">Selected files ({files.length})</p>
                    <Button variant="outline" size="sm" onClick={clearAll}>Clear</Button>
                  </div>
                  <ul className="space-y-2">
                    {files.map((f, idx) => (
                      <li key={`${f.name}-${idx}`} className="flex items-center justify-between rounded-md border p-2">
                        <span className="truncate pr-3">{idx + 1}. {f.name}</span>
                        <Button variant="outline" size="sm" onClick={() => removeAt(idx)}>Remove</Button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Layers className="h-5 w-5"/> Merge</CardTitle>
              <CardDescription>Click merge to combine the uploaded PDFs in order.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-3">
                <Button onClick={merge} disabled={files.length < 2}>Merge PDFs</Button>
              </div>

              <Alert className="mt-4 border-yellow-200 bg-yellow-50">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  Backend merge endpoint is not wired yet. UI is ready; action will be enabled once the API is added.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
