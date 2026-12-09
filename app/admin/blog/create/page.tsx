"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { SparklesGlassIcon as Sparkles } from "@thesvg/ui-react/sparkles"
import { ImageGlassIcon as ImageIcon } from "@thesvg/ui-react/image"
import { SearchGlassIcon as Search } from "@thesvg/ui-react/search"
import { CheckGlassIcon as Check } from "@thesvg/ui-react/check"
import { EyeGlassIcon as Eye } from "@thesvg/ui-react/eye"
import { PenGlassIcon as PenTool } from "@thesvg/ui-react/pen"
import { SaveGlassIcon as Save } from "@thesvg/ui-react/save"
import { ArrowLeftGlassIcon as ArrowLeft } from "@thesvg/ui-react/arrow-left"
import { RefreshCwGlassIcon as RefreshCw } from "@thesvg/ui-react/refresh-cw"
import { AdminNav } from "@/components/admin/admin-nav"
import { MarkdownContent } from "@/components/blog/markdown-content"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import type { Category } from "@/lib/blog-db"

interface PexelsPhoto {
  id: number
  photographer: string
  photographer_url: string
  alt: string
  src: {
    original: string
    large2x: string
    large: string
    medium: string
  }
}

export default function AdminBlogCreatePage() {
  const router = useRouter()
  const [categories, setCategories] = React.useState<Category[]>([])

  // AI Prompt State
  const [aiTopic, setAiTopic] = React.useState("")
  const [aiTone, setAiTone] = React.useState("expert")
  const [aiKeywords, setAiKeywords] = React.useState("")
  const [isGeneratingAi, setIsGeneratingAi] = React.useState(false)
  const [aiError, setAiError] = React.useState("")

  // Pexels Search State
  const [pexelsQuery, setPexelsQuery] = React.useState("coding technology programming")
  const [pexelsPhotos, setPexelsPhotos] = React.useState<PexelsPhoto[]>([])
  const [isSearchingPexels, setIsSearchingPexels] = React.useState(false)

  // Post Form State
  const [title, setTitle] = React.useState("")
  const [slug, setSlug] = React.useState("")
  const [excerpt, setExcerpt] = React.useState("")
  const [content, setContent] = React.useState("")
  const [coverImage, setCoverImage] = React.useState("")
  const [coverImageAlt, setCoverImageAlt] = React.useState("")
  const [coverImageCredit, setCoverImageCredit] = React.useState("")
  const [categoryId, setCategoryId] = React.useState<number | "">("")
  const [readingTime, setReadingTime] = React.useState(5)
  const [published, setPublished] = React.useState(true)
  const [featured, setFeatured] = React.useState(false)
  const [seoTitle, setSeoTitle] = React.useState("")
  const [seoDescription, setSeoDescription] = React.useState("")
  const [seoKeywords, setSeoKeywords] = React.useState("")

  // UI Tabs
  const [activeTab, setActiveTab] = React.useState<"editor" | "preview">("editor")
  const [isSaving, setIsSaving] = React.useState(false)
  const [saveError, setSaveError] = React.useState("")

  // Fetch categories
  React.useEffect(() => {
    async function loadCategories() {
      try {
        const res = await fetch("/api/blog/categories?admin=true")
        if (res.ok) {
          const data = await res.json()
          setCategories(data.categories || [])
          if (data.categories?.length > 0) {
            setCategoryId(data.categories[0].id)
          }
        }
      } catch (err) {
        console.error("Failed to load categories:", err)
      }
    }
    loadCategories()
  }, [])

  // Search Pexels helper
  const handleSearchPexels = async (queryToSearch: string) => {
    setIsSearchingPexels(true)
    try {
      const res = await fetch(
        `/api/blog/pexels?query=${encodeURIComponent(queryToSearch)}&per_page=8`
      )
      if (res.ok) {
        const data = await res.json()
        setPexelsPhotos(data.photos || [])
      }
    } catch (err) {
      console.error("Failed to search Pexels:", err)
    } finally {
      setIsSearchingPexels(false)
    }
  }

  // Trigger Pexels on load once
  React.useEffect(() => {
    queueMicrotask(() => {
      handleSearchPexels("coding technology minimal desk")
    })
  }, [])

  // Auto-generate slug from title
  const handleTitleChange = (val: string) => {
    setTitle(val)
    if (!slug || slug === "") {
      const generated = val
        .toLowerCase()
        .replace(/[^\w\s-]/g, "")
        .trim()
        .replace(/\s+/g, "-")
      setSlug(generated)
    }
  }

  // AI Generation Handler
  const handleGenerateAi = async () => {
    if (!aiTopic.trim()) {
      setAiError("Please enter a topic or concept prompt")
      return
    }

    setIsGeneratingAi(true)
    setAiError("")

    try {
      const selectedCategoryName =
        categories.find((c) => c.id === categoryId)?.name || ""

      const res = await fetch("/api/blog/generate-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: aiTopic,
          tone: aiTone,
          keywords: aiKeywords,
          category: selectedCategoryName,
        }),
      })

      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || "Failed to generate AI content")
      }

      const generated = await res.json()

      // Fill Form Fields
      setTitle(generated.title)
      setSlug(generated.slug)
      setExcerpt(generated.excerpt)
      setContent(generated.content)
      setReadingTime(generated.reading_time_minutes || 5)
      setSeoTitle(generated.seo_title || generated.title)
      setSeoDescription(generated.seo_description || generated.excerpt)
      setSeoKeywords(generated.seo_keywords || "")

      // Search Pexels automatically for the query suggested by AI!
      const query = generated.pexels_query || aiTopic
      setPexelsQuery(query)
      handleSearchPexels(query)
    } catch (err: unknown) {
      setAiError(err instanceof Error ? err.message : "Failed to generate article")
    } finally {
      setIsGeneratingAi(false)
    }
  }

  // Handle Select Photo
  const handleSelectPhoto = (photo: PexelsPhoto) => {
    setCoverImage(photo.src.large)
    setCoverImageAlt(photo.alt || title || "Blog cover image")
    setCoverImageCredit(`Photo by ${photo.photographer} on Pexels`)
  }

  // Save Post
  const handleSavePost = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title || !slug || !excerpt || !content || !coverImage || !categoryId) {
      setSaveError("Please fill all required fields (including cover image and category)")
      return
    }

    setIsSaving(true)
    setSaveError("")

    try {
      const res = await fetch("/api/blog/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          slug,
          excerpt,
          content,
          cover_image: coverImage,
          cover_image_alt: coverImageAlt,
          cover_image_credit: coverImageCredit,
          category_id: categoryId,
          published,
          featured,
          reading_time_minutes: readingTime,
          seo_title: seoTitle || title,
          seo_description: seoDescription || excerpt,
          seo_keywords: seoKeywords,
        }),
      })

      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || "Failed to create post")
      }

      router.push("/admin/blog")
    } catch (err: unknown) {
      setSaveError(err instanceof Error ? err.message : "Error saving post")
      setIsSaving(false)
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      <AdminNav />

      <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-8 max-w-7xl">
        {/* Top Header */}
        <div className="flex items-center justify-between pb-4 border-b border-border/50">
          <div className="flex items-center gap-3">
            <Button asChild variant="ghost" size="icon" className="size-8">
              <Link href="/admin/blog">
                <ArrowLeft className="size-4" />
              </Link>
            </Button>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
                Create New Article
              </h1>
              <p className="text-xs text-muted-foreground">
                Generate with OpenAI & Pexels, or write manually with rich Markdown.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setActiveTab(activeTab === "editor" ? "preview" : "editor")}
            >
              {activeTab === "editor" ? (
                <>
                  <Eye className="size-3.5 mr-1.5" />
                  <span>Preview</span>
                </>
              ) : (
                <>
                  <PenTool className="size-3.5 mr-1.5" />
                  <span>Edit</span>
                </>
              )}
            </Button>

            <Button
              onClick={handleSavePost}
              disabled={isSaving}
              size="sm"
              className="bg-primary text-primary-foreground font-semibold shadow-xs"
            >
              <Save className="size-3.5 mr-1.5" />
              <span>{isSaving ? "Publishing..." : published ? "Publish Post" : "Save Draft"}</span>
            </Button>
          </div>
        </div>

        {saveError && (
          <div className="p-3.5 rounded-xl bg-destructive/10 text-destructive text-xs border border-destructive/20 font-medium">
            {saveError}
          </div>
        )}

        {/* AI GENERATION ASSISTANT CARD */}
        <Card className="p-5 sm:p-6 border-primary/30 bg-primary/5 space-y-4 shadow-sm">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2 text-primary font-bold text-sm sm:text-base">
              <Sparkles className="size-5" />
              <span>AI Technical Article Generator (DeepSeek & Pexels)</span>
            </div>
            <Badge variant="outline" className="text-[10px] border-primary/30 text-primary font-mono font-semibold">
              DeepSeek V4.1 Flash
            </Badge>
          </div>

          <p className="text-xs text-muted-foreground leading-relaxed">
            Enter a topic, and AI will automatically craft the headline, SEO hook, in-depth Markdown sections, code snippets, and find matching high-resolution landscape images on Pexels.
          </p>

          {aiError && (
            <div className="p-2.5 rounded-lg bg-destructive/10 text-destructive text-xs border border-destructive/20">
              {aiError}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            <div className="sm:col-span-4">
              <Input
                value={aiTopic}
                onChange={(e) => setAiTopic(e.target.value)}
                placeholder="e.g. 21 Best Free React Components Libraries"
                className="bg-background/90 text-sm h-10"
              />
            </div>
            <div className="sm:col-span-3">
              <Input
                value={aiKeywords}
                onChange={(e) => setAiKeywords(e.target.value)}
                placeholder="Keywords (e.g. React, Next.js)"
                className="bg-background/90 text-sm h-10"
              />
            </div>
            <div className="sm:col-span-2">
              <Select
                value={aiTone}
                onValueChange={(val) => {
                  if (val) setAiTone(val)
                }}
              >
                <SelectTrigger className="w-full h-10 bg-background/90 text-xs sm:text-sm">
                  <SelectValue placeholder="Tone" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="expert">Expert</SelectItem>
                  <SelectItem value="tutorial">Tutorial</SelectItem>
                  <SelectItem value="curated">Showcase</SelectItem>
                  <SelectItem value="architecture">Architecture</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="sm:col-span-3">
              <Button
                type="button"
                onClick={handleGenerateAi}
                disabled={isGeneratingAi}
                className="w-full h-10 bg-primary text-primary-foreground font-semibold shadow-xs"
              >
                {isGeneratingAi ? (
                  <span className="flex items-center gap-1.5">
                    <RefreshCw className="size-3.5 animate-spin" />
                    <span>Writing Article...</span>
                  </span>
                ) : (
                  <span className="flex items-center gap-1.5">
                    <Sparkles className="size-3.5" />
                    <span>Generate with AI</span>
                  </span>
                )}
              </Button>
            </div>
          </div>
        </Card>

        {/* PEXELS COVER IMAGE PICKER */}
        <Card className="p-5 border-border/70 bg-card/80 space-y-4 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <ImageIcon className="size-4 text-primary" />
              <h3 className="text-sm font-bold text-foreground">
                Pexels Landscape Cover Photo Picker
              </h3>
            </div>

            <div className="flex items-center gap-2">
              <div className="relative w-full sm:w-64">
                <Input
                  value={pexelsQuery}
                  onChange={(e) => setPexelsQuery(e.target.value)}
                  placeholder="Search Pexels photos..."
                  className="h-8 text-xs bg-background"
                  onKeyDown={(e) => e.key === "Enter" && handleSearchPexels(pexelsQuery)}
                />
              </div>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => handleSearchPexels(pexelsQuery)}
                disabled={isSearchingPexels}
                className="h-8 text-xs"
              >
                <Search className="size-3 mr-1" />
                <span>Search</span>
              </Button>
            </div>
          </div>

          {/* Photos Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {pexelsPhotos.map((photo) => {
              const isSelected = coverImage === photo.src.large
              return (
                <div
                  key={photo.id}
                  onClick={() => handleSelectPhoto(photo)}
                  className={`group relative aspect-video rounded-xl overflow-hidden cursor-pointer border transition-colors ${
                    isSelected
                      ? "ring-2 ring-primary border-primary shadow-md"
                      : "border-border/60 hover:border-primary/50"
                  }`}
                >
                  <Image
                    src={photo.src.medium}
                    alt={photo.alt}
                    fill
                    unoptimized
                    className="object-cover group-hover:scale-105 transition-transform duration-200"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-2 text-center">
                    <span className="text-[10px] text-white font-medium line-clamp-1">
                      by {photo.photographer}
                    </span>
                  </div>
                  {isSelected && (
                    <div className="absolute top-2 right-2 size-5 rounded-full bg-primary text-white flex items-center justify-center shadow-md">
                      <Check className="size-3" />
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {/* Current Cover Preview */}
          {coverImage && (
            <div className="pt-2 border-t border-border/40 flex items-center gap-3 text-xs text-muted-foreground">
              <span className="font-semibold text-foreground">Selected Cover:</span>
              <span className="truncate max-w-xs">{coverImage}</span>
              {coverImageCredit && (
                <Badge variant="outline" className="text-[10px]">
                  {coverImageCredit}
                </Badge>
              )}
            </div>
          )}
        </Card>

        {/* EDITOR OR PREVIEW */}
        {activeTab === "preview" ? (
          <Card className="p-6 sm:p-8 border-border/70 bg-card/90 space-y-6 shadow-sm">
            <div className="border-b border-border/50 pb-4">
              <Badge variant="outline" className="mb-2">
                Live Article Preview
              </Badge>
              <h1 className="text-3xl font-extrabold text-foreground">{title || "Untitled Post"}</h1>
              <p className="text-muted-foreground text-sm mt-2">{excerpt}</p>
            </div>

            {coverImage && (
              <div className="relative aspect-video w-full rounded-xl overflow-hidden border border-border/60">
                <Image src={coverImage} alt={coverImageAlt} fill unoptimized className="object-cover" />
              </div>
            )}

            <MarkdownContent content={content || "*No content written yet.*"} />
          </Card>
        ) : (
          <form onSubmit={handleSavePost} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
              {/* Title */}
              <div className="sm:col-span-8 space-y-1.5">
                <label className="text-xs font-semibold text-foreground">Article Title *</label>
                <Input
                  value={title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  placeholder="e.g. 21 Best Free React Components Libraries To Kickstart Projects"
                  required
                />
              </div>

              {/* Category */}
              <div className="sm:col-span-4 space-y-1.5">
                <Label className="text-xs font-semibold text-foreground">Category *</Label>
                <Select
                  value={categoryId ? String(categoryId) : ""}
                  onValueChange={(val) => setCategoryId(val ? Number(val) : 0)}
                >
                  <SelectTrigger className="w-full h-9 bg-background text-xs sm:text-sm">
                    <SelectValue placeholder="Select Category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((c) => (
                      <SelectItem key={c.id} value={String(c.id)}>
                        {c.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Slug */}
              <div className="sm:col-span-8 space-y-1.5">
                <label className="text-xs font-semibold text-foreground">URL Slug *</label>
                <Input
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="21-best-free-react-components-libraries-to-kickstart-projects"
                  required
                />
              </div>

              {/* Reading Time */}
              <div className="sm:col-span-4 space-y-1.5">
                <label className="text-xs font-semibold text-foreground">Est. Reading Time (minutes)</label>
                <Input
                  type="number"
                  value={readingTime}
                  onChange={(e) => setReadingTime(Number(e.target.value))}
                  min={1}
                />
              </div>

              {/* Excerpt */}
              <div className="sm:col-span-12 space-y-1.5">
                <label className="text-xs font-semibold text-foreground">Excerpt Hook *</label>
                <Textarea
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  placeholder="A compelling 2-sentence introduction explaining the takeaways..."
                  rows={2}
                  required
                />
              </div>

              {/* Markdown Content */}
              <div className="sm:col-span-12 space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground">
                    Article Content (Markdown with code snippets & headings) *
                  </label>
                  <span className="text-[11px] text-muted-foreground font-mono">
                    {content.split(/\s+/).filter(Boolean).length} words
                  </span>
                </div>
                <Textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="# Introduction&#10;&#10;Write comprehensive markdown here with ```tsx code blocks..."
                  rows={14}
                  className="font-mono text-xs sm:text-sm leading-relaxed"
                  required
                />
              </div>

              {/* Publishing & SEO Toggles */}
              <div className="sm:col-span-12 p-4 rounded-xl border border-border/70 bg-card/70 space-y-4">
                <div className="flex flex-wrap items-center gap-6">
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="publish-immediately"
                      checked={published}
                      onCheckedChange={(c) => setPublished(!!c)}
                    />
                    <Label
                      htmlFor="publish-immediately"
                      className="cursor-pointer text-xs sm:text-sm font-medium"
                    >
                      Publish Immediately (Visible at /blog/{slug || "slug"})
                    </Label>
                  </div>

                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="mark-featured"
                      checked={featured}
                      onCheckedChange={(c) => setFeatured(!!c)}
                    />
                    <Label
                      htmlFor="mark-featured"
                      className="cursor-pointer text-xs sm:text-sm font-medium"
                    >
                      Mark as Featured
                    </Label>
                  </div>
                </div>

                <div className="pt-3 border-t border-border/50 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="text-[11px] font-semibold text-muted-foreground">SEO Title</label>
                    <Input
                      value={seoTitle}
                      onChange={(e) => setSeoTitle(e.target.value)}
                      placeholder="Title under 60 chars"
                      className="h-8 text-xs bg-background"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-muted-foreground">SEO Description</label>
                    <Input
                      value={seoDescription}
                      onChange={(e) => setSeoDescription(e.target.value)}
                      placeholder="Meta description 140-160 chars"
                      className="h-8 text-xs bg-background"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-muted-foreground">SEO Keywords</label>
                    <Input
                      value={seoKeywords}
                      onChange={(e) => setSeoKeywords(e.target.value)}
                      placeholder="react, components, ui"
                      className="h-8 text-xs bg-background"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-border/50">
              <Button asChild variant="outline">
                <Link href="/admin/blog">Cancel</Link>
              </Button>
              <Button
                type="submit"
                disabled={isSaving}
                className="bg-primary text-primary-foreground font-semibold"
              >
                {isSaving ? "Saving..." : published ? "Publish Article" : "Save as Draft"}
              </Button>
            </div>
          </form>
        )}
      </main>
    </div>
  )
}
