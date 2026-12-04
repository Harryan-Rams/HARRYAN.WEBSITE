import { useRef, useState } from 'react'
import { Film, ImagePlus, Loader2, Link2, Trash2 } from 'lucide-react'
import { uploadImage } from '@/lib/db'
import { cn } from '@/lib/utils'
import { useToast } from './Toast'

interface ImageUploaderProps {
  value: string | null
  onChange: (url: string | null) => void
  folder?: string
  label?: string
  aspect?: 'square' | 'wide' | 'portrait'
  /** Comma-separated accept list, e.g. "image/*", "video/*" or "image/*,video/*". */
  accept?: string
}

const aspectClass = {
  square: 'aspect-square',
  wide: 'aspect-video',
  portrait: 'aspect-[3/4]',
}

/** Detect a video URL by its file extension. */
const VIDEO_URL = /\.(mp4|webm|ogv|ogg|mov|m4v|avi|mkv)(\?|#|$)/i

function isVideoUrl(url: string | null): boolean {
  return Boolean(url && VIDEO_URL.test(url))
}

/** Check a file against an accept list such as "image/*,video/*". */
function isAccepted(file: File, accept: string): boolean {
  return accept
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean)
    .some((part) =>
      part.endsWith('/*') ? file.type.startsWith(part.slice(0, -1)) : file.type === part,
    )
}

/**
 * Reusable media field: pick a file (uploads to Supabase Storage or inline in
 * local mode) or paste a direct URL. Shows a live preview — an image or a
 * playable video depending on the file type.
 */
export function ImageUploader({
  value,
  onChange,
  folder = 'general',
  label = 'Image',
  aspect = 'wide',
  accept = 'image/*',
}: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState(false)
  const [showUrl, setShowUrl] = useState(false)
  const [urlDraft, setUrlDraft] = useState('')
  const { error, success } = useToast()

  const isImageOnly = accept === 'image/*'
  const acceptsVideo = accept.includes('video')
  const noun = isImageOnly ? 'Image' : 'File'

  const handleFile = async (file: File) => {
    if (!isAccepted(file, accept)) {
      error(
        isImageOnly
          ? 'Please choose an image file (PNG, JPG, WEBP…).'
          : `Please choose a supported file (${accept}).`,
      )
      return
    }
    setBusy(true)
    try {
      const url = await uploadImage(file, folder)
      onChange(url)
      success('Uploaded.')
    } catch (err) {
      error(err instanceof Error ? err.message : 'Upload failed.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div>
      <span className="label">{label}</span>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
        <div
          className={cn(
            'relative w-full overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] sm:w-52',
            aspectClass[aspect],
          )}
        >
          {value ? (
            isVideoUrl(value) ? (
              <video src={value} controls playsInline className="h-full w-full bg-black object-cover" />
            ) : (
              <img src={value} alt="Preview" className="h-full w-full object-cover" />
            )
          ) : (
            <div className="flex h-full w-full items-center justify-center text-white/25">
              {acceptsVideo ? <Film className="h-7 w-7" /> : <ImagePlus className="h-7 w-7" />}
            </div>
          )}
          {busy && (
            <div className="absolute inset-0 flex items-center justify-center bg-noir/70">
              <Loader2 className="h-6 w-6 animate-spin text-gold" />
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col gap-2">
          <input
            ref={inputRef}
            type="file"
            accept={accept}
            className="hidden"
            onChange={(event) => {
              const file = event.target.files?.[0]
              if (file) void handleFile(file)
              event.target.value = ''
            }}
          />
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className="btn-ghost px-4 py-2 text-xs"
              onClick={() => inputRef.current?.click()}
              disabled={busy}
            >
              {acceptsVideo ? <Film className="h-4 w-4" /> : <ImagePlus className="h-4 w-4" />} Upload file
            </button>
            <button
              type="button"
              className="btn-ghost px-4 py-2 text-xs"
              onClick={() => setShowUrl((prev) => !prev)}
            >
              <Link2 className="h-4 w-4" /> Use URL
            </button>
            {value && (
              <button
                type="button"
                className="btn-ghost px-4 py-2 text-xs text-red-200 hover:border-red-400/40"
                onClick={() => onChange(null)}
              >
                <Trash2 className="h-4 w-4" /> Remove
              </button>
            )}
          </div>
          {showUrl && (
            <div className="flex gap-2">
              <input
                className="field"
                placeholder="https://…"
                value={urlDraft}
                onChange={(event) => setUrlDraft(event.target.value)}
              />
              <button
                type="button"
                className="btn-primary px-4 py-2 text-xs"
                onClick={() => {
                  if (urlDraft.trim()) {
                    onChange(urlDraft.trim())
                    setUrlDraft('')
                    setShowUrl(false)
                  }
                }}
              >
                Save
              </button>
            </div>
          )}
          <p className="text-xs text-white/40">
            {value ? `${noun} ready.` : `No ${noun.toLowerCase()} selected yet.`}
          </p>
        </div>
      </div>
    </div>
  )
}
