"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Globe, FileCode2, FileOutput, AlertCircle } from "lucide-react"
import { toast } from "sonner"

export default function HtmlToPdfPage() {
  const [url, setUrl] = useState("")
  const [html, setHtml] = useState("")

  const convert = () => {
    if (!url && !html.trim()) return toast.error("Provide a URL or HTML content")
    toast.info("HTML/URL → PDF: backend endpoint not implemented yet.")
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <div className="container mx-auto p-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight">HTML to PDF</h1>
            <p className="text-muted-foreground">Convert a web page or HTML content to a PDF.</p>
          </div>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Globe className="h-5 w-5"/> From URL</CardTitle>
              <CardDescription>Enter a public URL to render as PDF.</CardDescription>
            </CardHeader>
            <CardContent>
              <Input placeholder="https://example.com" value={url} onChange={(e) => setUrl(e.target.value)} />
            </CardContent>
          </Card>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><FileCode2 className="h-5 w-5"/> From HTML</CardTitle>
              <CardDescription>Paste raw HTML to convert.</CardDescription>
            </CardHeader>
            <CardContent>
              <textarea className="w-full min-h-[160px] rounded-md border bg-background p-3 text-sm" placeholder="<html>..." value={html} onChange={(e) => setHtml(e.target.value)} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><FileOutput className="h-5 w-5"/> Convert</CardTitle>
              <CardDescription>Create a PDF from the provided source.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={convert} disabled={!url && !html.trim()}>Convert to PDF</Button>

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
