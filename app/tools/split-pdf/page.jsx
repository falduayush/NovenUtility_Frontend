"use client"

import { useState, useRef } from "react"
import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Upload, Split, AlertCircle } from "lucide-react"
import { toast } from "sonner"

export default function SplitPdfPage() {
  const [file, setFile] = useState(null)
  const [range, setRange] = useState("")
  const fileInputRef = useRef(null)

  const handleFile = (event) => {
    const f = event.target.files?.[0]
    if (!f) return
    if (!f.name.toLowerCase().endsWith('.pdf')) return toast.error("Please choose a PDF file")
    setFile(f)
  }

  const split = () => {
    if (!file) return toast.error("Upload a PDF first")
    if (!range.trim()) return toast.error("Provide page numbers or ranges (e.g., 1,3-5)")
    toast.info("Split PDF: backend endpoint not implemented yet.")
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <div className="container mx-auto p-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight">Split PDF</h1>
            <p className="text-muted-foreground">Extract one or more pages from your PDF.</p>
          </div>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Upload className="h-5 w-5"/> Upload PDF</CardTitle>
              <CardDescription>Select a PDF you want to split.</CardDescription>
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
              <CardTitle className="flex items-center gap-2"><Split className="h-5 w-5"/> Split Options</CardTitle>
              <CardDescription>Enter page numbers or ranges to extract (e.g., 1,3-5,9).</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 max-w-md">
                <div className="grid gap-2">
                  <Label htmlFor="range">Pages</Label>
                  <Input id="range" placeholder="1,3-5,9" value={range} onChange={(e) => setRange(e.target.value)} />
                </div>
                <div className="flex gap-3">
                  <Button onClick={split} disabled={!file || !range.trim()}>Split PDF</Button>
                </div>
              </div>

              <Alert className="mt-4 border-yellow-200 bg-yellow-50">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  Backend split endpoint is not wired yet. UI is ready; action will be enabled once the API is added.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
