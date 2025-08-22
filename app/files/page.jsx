import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Upload, Search, Filter } from "lucide-react"

export default function FilesPage() {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <div className="container mx-auto p-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight">My Files</h1>
            <p className="text-muted-foreground">
              Manage your uploaded files and documents
            </p>
          </div>

          {/* File Upload Area */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Upload Files</CardTitle>
              <CardDescription>
                Drag & drop files here, or click to select files
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center">
                <Upload className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                <p className="text-sm text-muted-foreground mb-2">
                  Files are automatically deleted after 2 hours.
                </p>
                <Button>
                  <Upload className="mr-2 h-4 w-4" />
                  Select Files
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* File Management */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>My Files</CardTitle>
                  <CardDescription>
                    Manage your uploaded files. They will be automatically deleted after 2 hours.
                  </CardDescription>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="relative">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search files..." className="pl-8 w-64" />
                  </div>
                  <Button variant="outline" size="icon">
                    <Filter className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {/* File Table Header */}
              <div className="grid grid-cols-4 gap-4 p-4 font-medium text-sm border-b">
                <div>Name</div>
                <div>Type</div>
                <div>Size</div>
                <div>Uploaded At</div>
              </div>

              {/* Empty State */}
              <div className="text-center py-12 text-muted-foreground">
                <Upload className="mx-auto h-12 w-12 mb-4 opacity-50" />
                <p className="text-lg font-medium mb-2">No files found</p>
                <p className="text-sm">Upload your first file to get started</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
