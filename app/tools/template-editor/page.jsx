"use client"

import { useState, useRef, useEffect } from "react"
import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Upload, FileText, Download, Trash2, Eye, Settings, Star, Info } from "lucide-react"
import { toast } from "sonner"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"
import { getApiBaseUrl, getBaseUrl } from "@/lib/config"

export default function TemplateEditorPage() {
  const [isUploading, setIsUploading] = useState(false)
  const [templateId, setTemplateId] = useState(null)
  const [variables, setVariables] = useState([])
  const [variableValues, setVariableValues] = useState({})
  const [templateName, setTemplateName] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)
  const [isDownloading, setIsDownloading] = useState(false)
  const [downloadUrl, setDownloadUrl] = useState(null)
  const [selectedFormat, setSelectedFormat] = useState("docx")
  const [outputFileName, setOutputFileName] = useState("generated-document")
  const [templates, setTemplates] = useState([])
  const [isLoadingTemplates, setIsLoadingTemplates] = useState(false)
  const [libreOfficeAvailable, setLibreOfficeAvailable] = useState(null)
  const [isSavingDefaults, setIsSavingDefaults] = useState(false)
  const [saveSelections, setSaveSelections] = useState({})
  const fileInputRef = useRef(null)
  const API_BASE_URL = getApiBaseUrl()

  // Load saved templates
  const loadTemplates = async () => {
    setIsLoadingTemplates(true)
    try {
      const response = await fetch(`${API_BASE_URL}/templates`)
      const data = await response.json()
      if (data.success) {
        setTemplates(data.templates)
      }
    } catch (error) {
      console.error("Failed to load templates:", error)
      toast.error("Failed to load saved templates")
    } finally {
      setIsLoadingTemplates(false)
    }
  }

  // Handle file upload
  const handleFileUpload = async (event) => {
    const file = event.target.files[0]
    if (!file) return

    // Validate file type
    if (!file.name.endsWith('.docx')) {
      toast.error("Please upload a .docx file")
      return
    }

    // Validate file size (10MB limit)
    if (file.size > 10 * 1024 * 1024) {
      toast.error("File size must be less than 10MB")
      return
    }

    // Pre-fill name from uploaded file base name
    try {
      const baseName = file.name.replace(/\.[^/.]+$/, "")
      setOutputFileName(baseName)
      setTemplateName(baseName)
    } catch {}

    setIsUploading(true)
    const formData = new FormData()
    formData.append('file', file)

    try {
      const response = await fetch(`${API_BASE_URL}/upload-template`, {
        method: 'POST',
        body: formData,
      })

      const data = await response.json()

      if (data.success) {
        setTemplateId(data.templateId)
        setVariables(data.variables)
        
        // Initialize variable values with empty strings
        const initialValues = {}
        data.variables.forEach(variable => {
          initialValues[variable] = ""
        })
        setVariableValues(initialValues)
        // Initialize save selections to false for all variables
        const initialSaves = {}
        data.variables.forEach(variable => {
          initialSaves[variable] = false
        })
        setSaveSelections(initialSaves)
        
        toast.success(data.message)
        
        // Reload templates list
        loadTemplates()
      } else {
        toast.error(data.error || "Failed to upload template")
      }
    } catch (error) {
      console.error("Upload error:", error)
      toast.error("Failed to upload template. Please check if the backend server is running.")
    } finally {
      setIsUploading(false)
    }
  }

  // Handle variable value change
  const handleVariableChange = (variableName, value) => {
    setVariableValues(prev => ({
      ...prev,
      [variableName]: value
    }))
  }

  // Generate document
  const generateDocument = async () => {
    if (!templateId) {
      toast.error("Please upload a template first")
      return
    }

    // Check if all variables have values
    const emptyVariables = variables.filter(variable => !variableValues[variable])
    if (emptyVariables.length > 0) {
      toast.error(`Please fill in all variables: ${emptyVariables.join(", ")}`)
      return
    }

    setIsGenerating(true)
    try {
      const response = await fetch(`${API_BASE_URL}/generate-document`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          templateId,
          variables: variableValues,
          format: selectedFormat
        }),
      })

      const data = await response.json()

      if (data.success) {
        // The backend returns downloadUrl as /api/download/filename
        // We need to construct the full URL correctly by using the base URL without /api
        const baseUrl = API_BASE_URL.replace('/api', '') // Remove /api from base URL
        const fullDownloadUrl = `${baseUrl}${data.downloadUrl}`
        setDownloadUrl(fullDownloadUrl)
        toast.success(data.message)
      } else {
        toast.error(data.error || "Failed to generate document")
      }
    } catch (error) {
      console.error("Generation error:", error)
      toast.error("Failed to generate document")
    } finally {
      setIsGenerating(false)
    }
  }

  // Download generated file
  const downloadFile = async () => {
    if (!downloadUrl) {
      toast.error('No file available for download')
      return
    }

    setIsDownloading(true)
    try {
      // Add a small delay to ensure the file is fully written
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const response = await fetch(downloadUrl, {
        method: 'GET',
        headers: {
          'Accept': '*/*',
        }
      })
      
      if (!response.ok) {
        throw new Error(`Download failed: ${response.status} ${response.statusText}`)
      }
      
      const blob = await response.blob()
      
      if (blob.size === 0) {
        throw new Error('Downloaded file is empty')
      }
      
      // Sanitize and build final file name
      const sanitizedBase = (outputFileName || 'generated-document')
        .trim()
        .replace(/[^a-zA-Z0-9._\- ]/g, '')
        .replace(/\s+/g, '-') || 'generated-document'
      const finalName = `${sanitizedBase}.${selectedFormat}`

      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = finalName
      link.style.display = 'none'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
      
      toast.success('File downloaded successfully!')
    } catch (error) {
      console.error('Download error:', error)
      toast.error(`Failed to download file: ${error.message}`)
    } finally {
      setIsDownloading(false)
    }
  }

  // Load template by ID
  const loadTemplate = async (templateId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/template/${templateId}`)
      const data = await response.json()
      
      if (data.success) {
        setTemplateId(templateId)
        setVariables(data.template.variables)
        
        // Initialize variable values, pre-filling with any saved defaults from backend
        const initialValues = {}
        const saved = data.template.savedValues || {}
        data.template.variables.forEach(variable => {
          initialValues[variable] = saved[variable] || ""
        })
        setVariableValues(initialValues)
        // Initialize save selections based on existing saved defaults
        const initialSaves = {}
        data.template.variables.forEach(variable => {
          initialSaves[variable] = Boolean(saved[variable])
        })
        setSaveSelections(initialSaves)
        
        // set template name from backend and default output filename
        const tName = data.template.name || ""
        setTemplateName(tName)
        if (tName) {
          setOutputFileName(tName)
        }
        
        toast.success("Template loaded successfully")
      } else {
        toast.error("Failed to load template")
      }
    } catch (error) {
      console.error("Load template error:", error)
      toast.error("Failed to load template")
    }
  }

  // Save defaults for current template
  const saveDefaults = async () => {
    if (!templateId) {
      toast.error("Please load a template first")
      return
    }
    // Filter only selected variables to save as defaults
    const selectedEntries = Object.entries(variableValues).filter(([key]) => saveSelections[key])
    if (selectedEntries.length === 0) {
      toast.error("Select at least one field to save as default")
      return
    }
    const selectedValues = Object.fromEntries(selectedEntries)
    setIsSavingDefaults(true)
    try {
      const response = await fetch(`${API_BASE_URL}/template/${templateId}/values`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ values: selectedValues })
      })
      const data = await response.json()
      if (data.success) {
        toast.success("Defaults saved for this template")
      } else {
        toast.error(data.error || "Failed to save defaults")
      }
    } catch (error) {
      console.error("Save defaults error:", error)
      toast.error("Failed to save defaults")
    } finally {
      setIsSavingDefaults(false)
    }
  }

  // Delete template
  const deleteTemplate = async (templateId) => {
    if (!confirm("Are you sure you want to delete this template?")) return

    try {
      const response = await fetch(`${API_BASE_URL}/template/${templateId}`, {
        method: 'DELETE',
      })

      const data = await response.json()

      if (data.success) {
        toast.success("Template deleted successfully")
        loadTemplates()
        
        // Clear current template if it was deleted
        if (templateId === templateId) {
          setTemplateId(null)
          setVariables([])
          setVariableValues({})
        }
      } else {
        toast.error("Failed to delete template")
      }
    } catch (error) {
      console.error("Delete error:", error)
      toast.error("Failed to delete template")
    }
  }

  // Check LibreOffice availability
  const checkLibreOffice = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/health`)
      const data = await response.json()
      setLibreOfficeAvailable(data.libreOfficeAvailable)
    } catch (error) {
      console.error("Failed to check LibreOffice availability:", error)
    }
  }

  // Load templates on component mount
  useEffect(() => {
    loadTemplates()
    checkLibreOffice()
  }, [])

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <div className="container mx-auto p-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight">Template Editor</h1>
            <p className="text-muted-foreground">
              Create and edit document templates with dynamic placeholders
            </p>
          </div>

          {/* File Upload Section */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="h-5 w-5" />
                Upload Template
              </CardTitle>
              <CardDescription>
                Upload a DOCX file with variables in the format {"{{VariableName}}"} to create a dynamic template.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div 
                className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                <p className="text-sm text-muted-foreground mb-4">
                  {isUploading ? "Uploading..." : "Click to upload a DOCX template"}
                </p>
                <Button disabled={isUploading} variant="outline">
                  {isUploading ? "Uploading..." : "Choose File"}
                </Button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".docx"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </div>
            </CardContent>
          </Card>

          {/* Variables Editor */}
          {variables.length > 0 && (
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Template Variables
                </CardTitle>
                <CardDescription>
                  Fill in the values for each variable in your template.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-4 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <div className="inline-flex items-center">
                            <Info className="h-4 w-4 mr-1" />
                            <span>Choose which values to remember for next time</span>
                          </div>
                        </TooltipTrigger>
                        <TooltipContent>
                          Only checked fields are stored as this template's defaults.
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>
                  {variables.length > 0 && (
                    <div className="flex items-center gap-2">
                      {(() => {
                        const allSelected = variables.length > 0 && variables.every(v => !!saveSelections[v])
                        return (
                          <>
                            <Switch
                              id="select-all-defaults"
                              checked={allSelected}
                              onCheckedChange={(checked) => {
                                const next = {}
                                variables.forEach(v => { next[v] = !!checked })
                                setSaveSelections(next)
                              }}
                            />
                            <Label htmlFor="select-all-defaults" className="text-sm">Mark all as default</Label>
                          </>
                        )
                      })()}
                    </div>
                  )}
                </div>

                <div className="hidden md:grid md:grid-cols-12 text-xs text-muted-foreground px-2 py-1">
                  <div className="md:col-span-3">Field</div>
                  <div className="md:col-span-6">Value</div>
                  <div className="md:col-span-3 text-right pr-1">Save default</div>
                </div>

                <div className="grid gap-3">
                  {variables.map((variable) => (
                    <div
                      key={variable}
                      className={cn(
                        "grid gap-2 md:grid-cols-12 items-center border rounded-lg p-3 transition-colors",
                        saveSelections[variable]
                          ? "bg-primary/5 border-primary/40"
                          : "hover:bg-muted/30"
                      )}
                    >
                      <div className="md:col-span-3 flex items-center gap-2">
                        <Label htmlFor={variable} className="font-medium">{variable}</Label>
                        {saveSelections[variable] && (
                          <Badge variant="secondary" className="hidden md:inline">Default</Badge>
                        )}
                      </div>
                      <div className="md:col-span-6">
                        <Input
                          id={variable}
                          value={variableValues[variable] || ""}
                          onChange={(e) => handleVariableChange(variable, e.target.value)}
                          placeholder={`Enter value for ${variable}`}
                        />
                        {saveSelections[variable] && (
                          <p className="mt-1 text-xs text-muted-foreground">This value will be saved as the default.</p>
                        )}
                      </div>
                      <div className="md:col-span-3 flex md:justify-end items-center gap-2">
                        {saveSelections[variable] ? (
                          <Star className="h-4 w-4 text-yellow-500" />
                        ) : (
                          <Star className="h-4 w-4 text-muted-foreground" />
                        )}
                        <Switch
                          id={`${variable}-save`}
                          checked={!!saveSelections[variable]}
                          onCheckedChange={(checked) =>
                            setSaveSelections(prev => ({ ...prev, [variable]: !!checked }))
                          }
                        />
                        <Label htmlFor={`${variable}-save`} className="text-sm">Save</Label>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="flex gap-4 mt-6">
                  <div className="flex-1">
                    <Label htmlFor="format">Output Format</Label>
                    <Select value={selectedFormat} onValueChange={setSelectedFormat}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="docx">DOCX</SelectItem>
                        <SelectItem value="pdf">PDF</SelectItem>
                      </SelectContent>
                    </Select>
                    
                    {selectedFormat === "pdf" && libreOfficeAvailable === false && (
                      <div className="mt-2 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <p className="text-yellow-800 text-sm">
                          ⚠️ <strong>PDF formatting may be limited</strong> - LibreOffice is not detected. 
                          For best PDF results, install LibreOffice and restart the server.
                        </p>
                      </div>
                    )}
                    
                    {selectedFormat === "pdf" && libreOfficeAvailable === true && (
                      <div className="mt-2 p-3 bg-green-50 border border-green-200 rounded-lg">
                        <p className="text-green-800 text-sm">
                          ✅ <strong>High-fidelity PDF conversion</strong> - LibreOffice is available for best results.
                        </p>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <Label htmlFor="fileName">File name</Label>
                    <Input
                      id="fileName"
                      value={outputFileName}
                      onChange={(e) => setOutputFileName(e.target.value)}
                      placeholder={templateName || "generated-document"}
                    />
                    <p className="text-xs text-muted-foreground mt-1">Extension added automatically ({selectedFormat}).</p>
                  </div>

                  <Button 
                    onClick={saveDefaults}
                    disabled={isSavingDefaults || !templateId}
                    variant="outline"
                    className="mt-6"
                  >
                    {isSavingDefaults ? "Saving..." : "Save as Defaults"}
                  </Button>

                  <Button 
                    onClick={generateDocument} 
                    disabled={isGenerating}
                    className="mt-6"
                  >
                    {isGenerating ? "Generating..." : "Generate Document"}
                  </Button>
                </div>

                {downloadUrl && (
                  <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                    <p className="text-green-800 mb-2">Document generated successfully!</p>
                    <Button 
                      onClick={downloadFile} 
                      variant="outline" 
                      size="sm"
                      disabled={isDownloading}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      {isDownloading ? "Downloading..." : `Download ${selectedFormat.toUpperCase()}`}
                    </Button>
                    
                    <p className="text-xs text-green-600 mt-2">
                      Click the download button to save your generated document.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          )}



          {/* Saved Templates */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Saved Templates
              </CardTitle>
              <CardDescription>
                Select a previously saved template to get started quickly.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isLoadingTemplates ? (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">Loading templates...</p>
                </div>
              ) : templates.length > 0 ? (
                <div className="grid gap-4">
                  {templates.map((template) => (
                    <div key={template.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <p className="font-medium">{template.name ? template.name : `Template ${template.id.slice(0, 8)}`}</p>
                        <p className="text-sm text-muted-foreground">
                          {template.variables.length} variables • Created {new Date(template.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => loadTemplate(template.id)}
                        >
                          <Eye className="h-4 w-4 mr-2" />
                          Load
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => deleteTemplate(template.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <Upload className="mx-auto h-12 w-12 mb-4 opacity-50" />
                  <p className="text-lg font-medium mb-2">No templates saved yet</p>
                  <p className="text-sm">Upload your first template to get started</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
