import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Upload, GitCompare } from "lucide-react"

export default function AICompareDocumentsPage() {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <div className="container mx-auto p-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight">AI Compare Documents</h1>
            <p className="text-muted-foreground">
              Use AI to compare two documents and highlight changes
            </p>
          </div>

          {/* AI Document Comparison */}
          <Card>
            <CardHeader>
              <CardTitle>AI Document Comparison</CardTitle>
              <CardDescription>
                Upload two versions of a DOCX or TXT file. The AI will analyze the changes and provide a rich,
                human-readable summary of what's different.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                {/* Original Document */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Original Document</CardTitle>
                    <CardDescription>Upload the first version of the file.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center">
                      <Upload className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                      <Button variant="outline">
                        Click to upload
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Revised Document */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Revised Document</CardTitle>
                    <CardDescription>Upload the modified version of the file.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center">
                      <Upload className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                      <Button variant="outline">
                        Click to upload
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="flex justify-center">
                <Button size="lg" className="px-8">
                  <GitCompare className="mr-2 h-4 w-4" />
                  Compare Documents
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
