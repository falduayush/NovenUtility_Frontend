"use client"

import { useState, useRef } from "react"
import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Upload, Hash, AlertCircle } from "lucide-react"
import { toast } from "sonner"

export default function AddPageNumbersPage() {
  const [file, setFile] = useState(null)
  const [position, setPosition] = useState("footer-right")
  const fileInputRef = useRef(null)

  const handleFile = (e) => {
    const f = e.target.files?.[0]
    if (!f) return
    if (!f.name.toLowerCase().endsWith('.pdf')) return toast.error("Please choose a PDF file")
    setFile(f)
  }

  const addNumbers = () => {
    if (!file) return toast.error("Upload a PDF first")
    toast.info(`Add page numbers (${position}): backend endpoint not implemented yet.`)
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <div className="container mx-auto p-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight">Add Page Numbers</h1>
            <p className="text-muted-foreground">Insert page numbers easily into your PDF documents.</p>
          </div>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Upload className="h-5 w-5"/> Upload PDF</CardTitle>
              <CardDescription>Select a PDF to add page numbers.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                <Upload className="mx-auto h-10 w-10 text-muted-foreground mb-3" />
                <p className="text-sm text-muted-foreground mb-3">Click to choose a PDF file</p>
                <Button variant="outline">Choose PDF</Button>
                <input ref={fileInputRef} type="file" accept=".pdf" onChange={handleFile} className="hidden" />
              </div>
              {file && (
                <p className="mt-3 text-sm">Selected: <span className="font-medium">{file.name}</span></p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Hash className="h-5 w-5"/> Options</CardTitle>
              <CardDescription>Choose where the page numbers should appear.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 max-w-md">
                <div className="grid gap-2">
                  <Label>Position</Label>
                  <select className="border rounded-md bg-background p-2" value={position} onChange={(e) => setPosition(e.target.value)}>
                    <option value="header-left">Header Left</option>
                    <option value="header-center">Header Center</option>
                    <option value="header-right">Header Right</option>
                    <option value="footer-left">Footer Left</option>
                    <option value="footer-center">Footer Center</option>
                    <option value="footer-right">Footer Right</option>
                  </select>
                </div>
                <div>
                  <Button onClick={addNumbers} disabled={!file}>Add Page Numbers</Button>
                </div>
              </div>

              <Alert className="mt-4 border-yellow-200 bg-yellow-50">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  Backend page-numbering endpoint is not wired yet. UI is ready; action will be enabled once the API is added.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
