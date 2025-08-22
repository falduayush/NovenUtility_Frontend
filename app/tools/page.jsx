"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Search,
  GitCompare,
  Merge,
  Split,
  FileText,
  ImageIcon,
  Edit,
  RotateCcw,
  Unlock,
  Shield,
  FileSignature,
  Wrench,
  Layers,
} from "lucide-react"

const tools = [
  {
    icon: GitCompare,
    title: "AI Compare Documents",
    description: "Use AI to compare two documents and highlight changes.",
    color: "text-blue-600",
    category: "AI Tools",
    href: "/tools/ai-compare-documents",
  },
  {
    icon: Merge,
    title: "Merge PDF",
    description: "Combine multiple PDF files into one single document.",
    color: "text-red-600",
    category: "PDF Operations",
    href: "/tools/merge-pdf",
  },
  {
    icon: Split,
    title: "Split PDF",
    description: "Extract one or more pages from your PDF.",
    color: "text-green-600",
    category: "PDF Operations",
    href: "/tools/split-pdf",
  },
  {
    icon: FileText,
    title: "Compress PDF",
    description: "Reduce file size while optimizing for quality.",
    color: "text-purple-600",
    category: "PDF Operations",
    href: "/tools/compress-pdf",
  },
  {
    icon: FileText,
    title: "PDF to Word",
    description: "Convert PDF files to editable DOCX documents.",
    color: "text-blue-600",
    category: "Conversion",
    href: "/tools/pdf-to-word",
  },
  {
    icon: FileText,
    title: "PDF to PowerPoint",
    description: "Convert PDFs to editable PPTX presentations.",
    color: "text-orange-600",
    category: "Conversion",
    href: "/tools/pdf-to-powerpoint",
  },
  {
    icon: FileText,
    title: "PDF to Excel",
    description: "Convert PDF tables to editable Excel spreadsheets.",
    color: "text-green-600",
    category: "Conversion",
    href: "/tools/pdf-to-excel",
  },
  {
    icon: ImageIcon,
    title: "PDF to JPG",
    description: "Extract all images from a PDF as convert images to JPG.",
    color: "text-yellow-600",
    category: "Conversion",
    href: "/tools/pdf-to-jpg",
  },
  {
    icon: FileText,
    title: "Word to PDF",
    description: "Convert DOCX documents to PDF files.",
    color: "text-blue-600",
    category: "Conversion",
    href: "/tools/word-to-pdf",
  },
  {
    icon: FileText,
    title: "PowerPoint to PDF",
    description: "Convert PPTX presentations to PDF files.",
    color: "text-orange-600",
    category: "Conversion",
    href: "/tools/powerpoint-to-pdf",
  },
  {
    icon: FileText,
    title: "Excel to PDF",
    description: "Convert Excel spreadsheets to PDF files.",
    color: "text-green-600",
    category: "Conversion",
    href: "/tools/excel-to-pdf",
  },
  {
    icon: ImageIcon,
    title: "JPG to PDF",
    description: "Convert JPG images to a PDF file.",
    color: "text-yellow-600",
    category: "Conversion",
    href: "/tools/jpg-to-pdf",
  },
  {
    icon: FileText,
    title: "HTML to PDF",
    description: "Convert web pages to PDF documents.",
    color: "text-purple-600",
    category: "Conversion",
    href: "/tools/html-to-pdf",
  },
  {
    icon: Edit,
    title: "Edit PDF",
    description: "Add text, images, comments and highlights to a PDF.",
    color: "text-blue-600",
    category: "Editing",
    href: "/tools/edit-pdf",
  },
  {
    icon: FileText,
    title: "Add Page Numbers",
    description: "Insert page numbers easily into your PDF documents.",
    color: "text-gray-600",
    category: "Editing",
    href: "/tools/add-page-numbers",
  },
  {
    icon: FileText,
    title: "Add Watermark",
    description: "Stamp an image or text over your PDF documents.",
    color: "text-cyan-600",
    category: "Editing",
    href: "/tools/add-watermark",
  },
  {
    icon: RotateCcw,
    title: "Rotate PDF",
    description: "Rotate any or all pages in your PDF as you need.",
    color: "text-indigo-600",
    category: "Editing",
    href: "/tools/rotate-pdf",
  },
  {
    icon: Unlock,
    title: "Unlock PDF",
    description: "Remove password, encryption, and permissions.",
    color: "text-yellow-600",
    category: "Security",
    href: "/tools/unlock-pdf",
  },
  {
    icon: Shield,
    title: "Protect PDF",
    description: "Add a password and encrypt your PDF file.",
    color: "text-red-600",
    category: "Security",
    href: "/tools/protect-pdf",
  },
  {
    icon: Layers,
    title: "Organize PDF",
    description: "Sort, add, and delete PDF pages.",
    color: "text-purple-600",
    category: "PDF Operations",
    href: "/tools/organize-pdf",
  },
  {
    icon: FileSignature,
    title: "Sign PDF",
    description: "Sign yourself or request signatures from others.",
    color: "text-green-600",
    category: "Security",
    href: "/tools/sign-pdf",
  },
  {
    icon: Wrench,
    title: "Repair PDF",
    description: "Repair a damaged PDF and recover data.",
    color: "text-orange-600",
    category: "PDF Operations",
    href: "/tools/repair-pdf",
  },
]

const categories = ["All", "AI Tools", "PDF Operations", "Conversion", "Editing", "Security"]

export default function ToolsPage() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")

  const filteredTools = tools.filter((tool) => {
    const matchesSearch =
      tool.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tool.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "All" || tool.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <div className="container mx-auto p-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight">All Tools</h1>
            <p className="text-muted-foreground">
              Access all the available file tools to boost your productivity.
            </p>
          </div>

          {/* Search and Filters */}
          <div className="mb-6 flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search tools..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              {categories.map((category) => (
                <Badge
                  key={category}
                  variant={selectedCategory === category ? "default" : "secondary"}
                  className="cursor-pointer"
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </Badge>
              ))}
            </div>
          </div>

          {/* Results count */}
          <div className="mb-4 text-sm text-muted-foreground">
            Showing {filteredTools.length} of {tools.length} tools
          </div>

          {/* Tools Grid */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredTools.map((tool, index) => {
              const Icon = tool.icon
              return (
                <Card 
                  key={index} 
                  className="cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => router.push(tool.href)}
                >
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className={`p-2 rounded-lg ${tool.color} bg-opacity-10`}>
                        <Icon className={`h-6 w-6 ${tool.color}`} />
                      </div>
                      <Badge variant="secondary">{tool.category}</Badge>
                    </div>
                    <CardTitle className="text-lg">{tool.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{tool.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {filteredTools.length === 0 && (
            <div className="text-center py-12">
              <p className="text-lg font-medium text-muted-foreground mb-2">
                No tools found matching your criteria.
              </p>
              <p className="text-sm text-muted-foreground">
                Try adjusting your search or category filter.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
