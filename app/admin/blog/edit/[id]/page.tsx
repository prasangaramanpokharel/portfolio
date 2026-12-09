"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { useParams, useRouter } from "next/navigation"
import { ImageGlassIcon as ImageIcon } from "@thesvg/ui-react/image"
import { SearchGlassIcon as Search } from "@thesvg/ui-react/search"
import { CheckGlassIcon as Check } from "@thesvg/ui-react/check"
import { EyeGlassIcon as Eye } from "@thesvg/ui-react/eye"
import { PenGlassIcon as PenTool } from "@thesvg/ui-react/pen"
import { SaveGlassIcon as Save } from "@thesvg/ui-react/save"
import { ArrowLeftGlassIcon as ArrowLeft } from "@thesvg/ui-react/arrow-left"
import { RefreshCwGlassIcon as RefreshCw } from "@thesvg/ui-react/refresh-cw"
import { ExternalLinkGlassIcon as ExternalLink } from "@thesvg/ui-react/external-link"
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
import type { Category, Post } from "@/lib/blog-db"

interface PexelsPhoto {
  id: number
  photographer: string
  alt: string
  src: {
    large: string
    medium: string
  }
}

export default function AdminBlogEditPage() {
  const params = useParams()
  const router = useRouter()
  const postId = params.id as string

  const [categories, setCategories] = React.useState<Category[]>([])
  const [isLoadingPost, setIsLoadingPost] = React.useState(true)

  // Pexels Search
  const [pexelsQuery, setPexelsQuery] = React.useState("")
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

  // Load post and categories
  React.useEffect(() => {
    async function loadData() {
      setIsLoadingPost(true)
      try {
        const [catRes, postRes] = await Promise.all([
          fetch("/api/blog/categories?admin=true"),
          fetch(`/api/blog/posts/${postId}`),
        ])

        if (catRes.ok) {
          const catData = await catRes.json()
          setCategories(catData.categories || [])
        }

        if (postRes.ok) {
          const postData = await postRes.json()
          const p: Post = postData.post
          if (p) {
            setTitle(p.title)
            setSlug(p.slug)
            setExcerpt(p.excerpt)
            setContent(p.content)
            setCoverImage(p.cover_image)
            setCoverImageAlt(p.cover_image_alt || "")
            setCoverImageCredit(p.cover_image_credit || "")
            setCategoryId(p.category_id)
            setReadingTime(p.reading_time_minutes || 5)
            setPublished(p.published)
            setFeatured(p.featured || false)
            setSeoTitle(p.seo_title || "")
            setSeoDescription(p.seo_description || "")
            setSeoKeywords(p.seo_keywords || "")
            setPexelsQuery(p.title)
          }
        }
      } catch (err) {
        console.error("Failed to load post:", err)
      } finally {
        setIsLoadingPost(false)
      }
    }

    if (postId) loadData()
  }, [postId])

  // Search Pexels helper
  const handleSearchPexels = async (queryToSearch: string) => {
    if (!queryToSearch.trim()) return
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

  // Handle Save
  const handleSavePost = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaving(true)
    setSaveError("")

    try {
      const res = await fetch(`/api/blog/posts/${postId}`, {
        method: "PUT",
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
        throw new Error(err.error || "Failed to update post")
      }

      router.push("/admin/blog")
    } catch (err: unknown) {
      setSaveError(err instanceof Error ? err.message : "Error saving post")
      setIsSaving(false)
    }
  }

  if (isLoadingPost) {
    return (
      <div className="min-h-screen bg-background flex flex-col md:flex-row">
        <AdminNav />
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <RefreshCw className="size-4 animate-spin text-primary" />
            <span>Loading article from database...</span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      <AdminNav />

      <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-8 max-w-7xl">
        <div className="flex items-center justify-between pb-4 border-b border-border/50">
          <div className="flex items-center gap-3">
            <Button asChild variant="ghost" size="icon" className="size-8">
              <Link href="/admin/blog">
                <ArrowLeft className="size-4" />
              </Link>
            </Button>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
                Edit Article
              </h1>
              <p className="text-xs text-muted-foreground font-mono">
                /blog/{slug}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {published && (
              <Button asChild variant="ghost" size="sm" className="text-xs">
                <Link href={`/blog/${slug}`} target="_blank">
                  <span>View Live</span>
                  <ExternalLink className="size-3 ml-1" />
                </Link>
              </Button>
            )}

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
              <span>{isSaving ? "Saving..." : "Save Changes"}</span>
            </Button>
          </div>
        </div>

        {saveError && (
          <div className="p-3.5 rounded-xl bg-destructive/10 text-destructive text-xs border border-destructive/20 font-medium">
            {saveError}
          </div>
        )}

        {/* PEXELS COVER IMAGE PICKER */}
        <Card className="p-5 border-border/70 bg-card/80 space-y-4 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <ImageIcon className="size-4 text-primary" />
              <h3 className="text-sm font-bold text-foreground">
                Update Cover Image from Pexels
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

          {pexelsPhotos.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {pexelsPhotos.map((photo) => {
                const isSelected = coverImage === photo.src.large
                return (
                  <div
                    key={photo.id}
                    onClick={() => {
                      setCoverImage(photo.src.large)
                      setCoverImageAlt(photo.alt || title)
                      setCoverImageCredit(`Photo by ${photo.photographer} on Pexels`)
                    }}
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
                    {isSelected && (
                      <div className="absolute top-2 right-2 size-5 rounded-full bg-primary text-white flex items-center justify-center shadow-md">
                        <Check className="size-3" />
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )}

          {coverImage && (
            <div className="flex items-center gap-3 text-xs text-muted-foreground pt-1 border-t border-border/40">
              <span className="font-semibold text-foreground">Current Cover:</span>
              <span className="truncate max-w-sm">{coverImage}</span>
              {coverImageCredit && <Badge variant="outline">{coverImageCredit}</Badge>}
            </div>
          )}
        </Card>

        {/* EDITOR OR PREVIEW */}
        {activeTab === "preview" ? (
          <Card className="p-6 sm:p-8 border-border/70 bg-card/90 space-y-6 shadow-sm">
            <h1 className="text-3xl font-extrabold text-foreground">{title}</h1>
            <p className="text-muted-foreground text-sm">{excerpt}</p>
            {coverImage && (
              <div className="relative aspect-video w-full rounded-xl overflow-hidden border border-border/60">
                <Image src={coverImage} alt={coverImageAlt} fill unoptimized className="object-cover" />
              </div>
            )}
            <MarkdownContent content={content} />
          </Card>
        ) : (
          <form onSubmit={handleSavePost} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
              <div className="sm:col-span-8 space-y-1.5">
                <label className="text-xs font-semibold text-foreground">Article Title *</label>
                <Input value={title} onChange={(e) => setTitle(e.target.value)} required />
              </div>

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

              <div className="sm:col-span-8 space-y-1.5">
                <label className="text-xs font-semibold text-foreground">URL Slug *</label>
                <Input value={slug} onChange={(e) => setSlug(e.target.value)} required />
              </div>

              <div className="sm:col-span-4 space-y-1.5">
                <label className="text-xs font-semibold text-foreground">Reading Time (min)</label>
                <Input
                  type="number"
                  value={readingTime}
                  onChange={(e) => setReadingTime(Number(e.target.value))}
                  min={1}
                />
              </div>

              <div className="sm:col-span-12 space-y-1.5">
                <label className="text-xs font-semibold text-foreground">Excerpt Hook *</label>
                <Textarea
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  rows={2}
                  required
                />
              </div>

              <div className="sm:col-span-12 space-y-1.5">
                <label className="text-xs font-semibold text-foreground">Markdown Content *</label>
                <Textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  rows={14}
                  className="font-mono text-xs sm:text-sm leading-relaxed"
                  required
                />
              </div>

              <div className="sm:col-span-12 p-4 rounded-xl border border-border/70 bg-card/70 space-y-4">
                <div className="flex flex-wrap items-center gap-6">
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="edit-published"
                      checked={published}
                      onCheckedChange={(c) => setPublished(!!c)}
                    />
                    <Label
                      htmlFor="edit-published"
                      className="cursor-pointer text-xs sm:text-sm font-medium"
                    >
                      Published
                    </Label>
                  </div>

                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="edit-featured"
                      checked={featured}
                      onCheckedChange={(c) => setFeatured(!!c)}
                    />
                    <Label
                      htmlFor="edit-featured"
                      className="cursor-pointer text-xs sm:text-sm font-medium"
                    >
                      Featured
                    </Label>
                  </div>
                </div>

                <div className="pt-3 border-t border-border/50 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="text-[11px] font-semibold text-muted-foreground">SEO Title</label>
                    <Input
                      value={seoTitle}
                      onChange={(e) => setSeoTitle(e.target.value)}
                      className="h-8 text-xs bg-background"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-muted-foreground">SEO Description</label>
                    <Input
                      value={seoDescription}
                      onChange={(e) => setSeoDescription(e.target.value)}
                      className="h-8 text-xs bg-background"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-muted-foreground">SEO Keywords</label>
                    <Input
                      value={seoKeywords}
                      onChange={(e) => setSeoKeywords(e.target.value)}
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
              <Button type="submit" disabled={isSaving} className="bg-primary text-primary-foreground font-semibold">
                {isSaving ? "Saving..." : "Save Changes"}
              </Button>
            </div>
          </form>
        )}
      </main>
    </div>
  )
}
