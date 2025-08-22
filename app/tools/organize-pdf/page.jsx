"use client"

import { useState, useRef } from "react"
import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Upload, Layers, AlertCircle } from "lucide-react"
import { toast } from "sonner"

export default function OrganizePdfPage() {
  const [file, setFile] = useState(null)
  const fileInputRef = useRef(null)

  const handleFile = (e) => {
    const f = e.target.files?.[0]
    if (!f) return
    if (!f.name.toLowerCase().endsWith('.pdf')) return toast.error("Please choose a PDF file")
    setFile(f)
  }

  const openOrganizer = () => {
    if (!file) return toast.error("Upload a PDF first")
    toast.info("Organize PDF: not implemented yet. This will open a page sorter UI.")
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <div className="container mx-auto p-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight">Organize PDF</h1>
            <p className="text-muted-foreground">Sort, add, and delete PDF pages.</p>
          </div>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Upload className="h-5 w-5"/> Upload PDF</CardTitle>
              <CardDescription>Select a PDF to organize pages.</CardDescription>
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
              <CardTitle className="flex items-center gap-2"><Layers className="h-5 w-5"/> Organizer</CardTitle>
              <CardDescription>Open the organizer to reorder/remove pages.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={openOrganizer} disabled={!file}>Open Organizer</Button>

              <Alert className="mt-4 border-yellow-200 bg-yellow-50">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  Organizer UI is not implemented yet. This page provides the entry point and file handling.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
