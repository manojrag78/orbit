import { cn, formatBytes } from '@orbit-ui/core'
import { UploadIcon, XIcon } from '@orbit-ui/icons'
import * as React from 'react'

export interface FileUploadProps {
  accept?: string
  multiple?: boolean
  maxSize?: number
  disabled?: boolean
  value?: File[]
  onChange?: (files: File[]) => void
  onError?: (message: string) => void
  className?: string
  label?: string
}

export function FileUpload({
  accept,
  multiple = false,
  maxSize,
  disabled = false,
  value = [],
  onChange,
  onError,
  className,
  label = 'Drag and drop files here, or click to browse',
}: FileUploadProps) {
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = React.useState(false)

  const handleFiles = (fileList: FileList | null) => {
    if (!fileList) return
    const selected = Array.from(fileList)
    if (maxSize) {
      const oversized = selected.find((f) => f.size > maxSize)
      if (oversized) {
        onError?.(`File "${oversized.name}" exceeds max size of ${formatBytes(maxSize)}`)
        return
      }
    }
    onChange?.(multiple ? [...value, ...selected] : selected.slice(0, 1))
  }

  const removeFile = (index: number) => {
    onChange?.(value.filter((_, i) => i !== index))
  }

  return (
    <div className={cn('space-y-2', className)}>
      <div
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-disabled={disabled}
        onClick={() => !disabled && inputRef.current?.click()}
        onKeyDown={(e) => {
          if (!disabled && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault()
            inputRef.current?.click()
          }
        }}
        onDragOver={(e) => {
          e.preventDefault()
          if (!disabled) setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault()
          setDragging(false)
          if (!disabled) handleFiles(e.dataTransfer.files)
        }}
        className={cn(
          'flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-border p-6 text-center transition-colors',
          'hover:border-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
          dragging && 'border-primary bg-accent/50',
          disabled && 'cursor-not-allowed opacity-50',
        )}
      >
        <UploadIcon className="mb-2 h-6 w-6 text-muted-foreground" />
        <p className="text-sm text-muted-foreground">{label}</p>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
      </div>

      {value.length > 0 && (
        <ul className="space-y-1">
          {value.map((file, idx) => (
            <li
              key={`${file.name}-${idx}`}
              className="flex items-center justify-between rounded-md border border-border px-3 py-1.5 text-sm"
            >
              <span className="truncate">
                {file.name}{' '}
                <span className="text-xs text-muted-foreground">({formatBytes(file.size)})</span>
              </span>
              <button
                type="button"
                aria-label={`Remove ${file.name}`}
                onClick={() => removeFile(idx)}
                className="ml-2 rounded p-0.5 text-muted-foreground hover:text-foreground"
              >
                <XIcon className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
