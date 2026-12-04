type Props = {
  src?: string
  alt?: string
  className?: string
  rounded?: string
  priority?: boolean
  fit?: 'cover' | 'contain'
}

export function ImagePlaceholder({
  src,
  alt = '',
  className = '',
  rounded = 'rounded-[16px]',
  priority = false,
  fit = 'cover',
}: Props) {
  // No default plate — keep screens clean; callers opt into bg-* when needed.
  const keepsOwnBackground = className.includes('bg-')

  return (
    <div
      className={`media-frame ${rounded} ${className}`}
      data-plate={keepsOwnBackground ? 'none' : undefined}
    >
      {src ? (
        <img
          src={src}
          alt={alt}
          decoding="async"
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          draggable={false}
          className={fit === 'contain' ? 'is-contain' : undefined}
          onError={(event) => {
            event.currentTarget.style.display = 'none'
          }}
        />
      ) : null}
    </div>
  )
}
