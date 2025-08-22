"use client"

import { useState, useRef } from "react"
import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Upload, Gauge, AlertCircle } from "lucide-react"
import { toast } from "sonner"

export default function CompressPdfPage() {
  const [file, setFile] = useState(null)
  const [quality, setQuality] = useState(75)
  const fileInputRef = useRef(null)

  const handleFile = (event) => {
    const f = event.target.files?.[0]
    if (!f) return
    if (!f.name.toLowerCase().endsWith('.pdf')) return toast.error("Please choose a PDF file")
    setFile(f)
  }

  const compress = () => {
    if (!file) return toast.error("Upload a PDF first")
    toast.info(`Compress PDF (quality ${quality}%): backend endpoint not implemented yet.`)
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <div className="container mx-auto p-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight">Compress PDF</h1>
            <p className="text-muted-foreground">Reduce file size while optimizing for quality.</p>
          </div>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Upload className="h-5 w-5"/> Upload PDF</CardTitle>
              <CardDescription>Select a PDF to compress.</CardDescription>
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
              <CardTitle className="flex items-center gap-2"><Gauge className="h-5 w-5"/> Compression</CardTitle>
              <CardDescription>Choose compression quality (higher is better quality, larger size).</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 max-w-md">
                <div className="grid gap-2">
                  <Label htmlFor="quality">Quality: {quality}%</Label>
                  <input id="quality" type="range" min={30} max={100} step={5} value={quality} onChange={(e) => setQuality(Number(e.target.value))} />
                </div>
                <div className="flex gap-3">
                  <Button onClick={compress} disabled={!file}>Compress PDF</Button>
                </div>
              </div>

              <Alert className="mt-4 border-yellow-200 bg-yellow-50">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  Backend compress endpoint is not wired yet. UI is ready; action will be enabled once the API is added.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
