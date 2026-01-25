"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, X, Play } from "lucide-react"

import { Button } from "@/components/ui/button"
import type { PropertyMedia } from "@/app/properties/data"
import { optimizeCloudinaryUrl } from "@/lib/image-loader"

type PropertyGalleryProps = {
  media: PropertyMedia[]
  certificationStatus?: string
}

const FALLBACK_IMAGE = "/residential.svg"

export function PropertyGallery({ media, certificationStatus }: PropertyGalleryProps) {
  // Don't render if no media
  if (!media || media.length === 0) {
    return null
  }

  // Separate videos and images
  const videos = media.filter((item) => item.type === "video")
  const images = media.filter((item) => item.type === "image")

  // For both mobile and desktop: only show images in gallery (no videos)
  const mobileMedia = images
  const desktopMedia = images

  // Find first image to show as main image
  // Both desktop and mobile now only show images
  const desktopFirstImageIndex = desktopMedia.length > 0 ? 0 : -1
  const mobileFirstImageIndex = mobileMedia.length > 0 ? 0 : -1
  const initialDesktopMainIndex = desktopFirstImageIndex >= 0 ? desktopFirstImageIndex : 0
  const initialMobileMainIndex = mobileFirstImageIndex >= 0 ? mobileFirstImageIndex : 0

  // Use separate indices for mobile and desktop
  const [desktopMainIndex, setDesktopMainIndex] = useState(initialDesktopMainIndex)
  const [mobileMainIndex, setMobileMainIndex] = useState(initialMobileMainIndex)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const [rotationIndex, setRotationIndex] = useState(0)
  const [touchStart, setTouchStart] = useState<number | null>(null)
  const [touchStartY, setTouchStartY] = useState<number | null>(null)
  const [touchEnd, setTouchEnd] = useState<number | null>(null)
  const [isHorizontalSwipe, setIsHorizontalSwipe] = useState(false)

  const handleOpenLightbox = (index: number, isMobile = false) => {
    // Use image index directly since we only show images in lightbox
    setLightboxIndex(index)
  }
  const handleCloseLightbox = () => setLightboxIndex(null)
  const handlePrev = () =>
    setLightboxIndex((current) => (current === null ? null : (current - 1 + images.length) % images.length))
  const handleNext = () => setLightboxIndex((current) => (current === null ? null : (current + 1) % images.length))

  // Get thumbnail indices excluding the main image
  const getThumbnails = (mediaArray: PropertyMedia[], mainIdx: number) => {
    const availableThumbnails = mediaArray
      .map((_, idx) => idx)
      .filter((idx) => idx !== mainIdx)

    const thumbnailIndices: number[] = []
    for (let i = 0; i < 4; i++) {
      if (availableThumbnails.length > 0) {
        thumbnailIndices.push(availableThumbnails[i % availableThumbnails.length])
      } else {
        thumbnailIndices.push(mainIdx)
      }
    }
    return thumbnailIndices
  }

  const desktopThumbnailIndices = getThumbnails(desktopMedia, desktopMainIndex)
  const mobileThumbnailIndices = getThumbnails(mobileMedia, mobileMainIndex)

  // Get remaining images (beyond the first 5 shown) - for desktop
  const currentlyShownIndices = [desktopMainIndex, ...desktopThumbnailIndices]
  const remainingIndices = desktopMedia
    .map((_, idx) => idx)
    .filter((idx) => !currentlyShownIndices.includes(idx))

  // Handle clicking the last thumbnail - rotate through remaining images if counter is shown
  const handleLastThumbnailClick = () => {
    if (remainingIndices.length > 0) {
      const nextRotationIndex = (rotationIndex + 1) % remainingIndices.length
      setRotationIndex(nextRotationIndex)
      setDesktopMainIndex(remainingIndices[nextRotationIndex])
    } else {
      // If no remaining images, just set the clicked thumbnail as main
      setDesktopMainIndex(desktopThumbnailIndices[desktopThumbnailIndices.length - 1])
    }
  }

  // Mobile slider navigation with smooth transitions (only for images)
  const handleMobilePrev = () => {
    setMobileMainIndex((current) => (current - 1 + mobileMedia.length) % mobileMedia.length)
  }

  const handleMobileNext = () => {
    setMobileMainIndex((current) => (current + 1) % mobileMedia.length)
  }

  // Minimum swipe distance (in pixels)
  const minSwipeDistance = 50

  // Handle touch start
  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null)
    setTouchStart(e.targetTouches[0].clientX)
    setTouchStartY(e.targetTouches[0].clientY)
    setIsHorizontalSwipe(false)
  }

  // Handle touch move
  const onTouchMove = (e: React.TouchEvent) => {
    const currentX = e.targetTouches[0].clientX
    const currentY = e.targetTouches[0].clientY

    // Determine direction on first significant movement
    if (touchStart !== null && touchStartY !== null && !isHorizontalSwipe) {
      const diffX = Math.abs(currentX - touchStart)
      const diffY = Math.abs(currentY - touchStartY)

      // If horizontal movement > vertical, it's a horizontal swipe
      if (diffX > diffY && diffX > 10) {
        setIsHorizontalSwipe(true)
      }
    }

    // Only track end position for horizontal swipes
    if (isHorizontalSwipe) {
      setTouchEnd(currentX)
    }
  }

  // Handle touch end - detect swipe direction
  const onTouchEnd = () => {
    // Only handle if it was a horizontal swipe
    if (!isHorizontalSwipe || !touchStart || !touchEnd) return

    const distance = touchStart - touchEnd
    const isLeftSwipe = distance > minSwipeDistance
    const isRightSwipe = distance < -minSwipeDistance

    if (isLeftSwipe && mobileMedia.length > 1) {
      handleMobileNext()
    }
    if (isRightSwipe && mobileMedia.length > 1) {
      handleMobilePrev()
    }
  }

  // Handle tap on mobile image - open lightbox
  const handleMobileImageTap = () => {
    // Only open lightbox on tap, not on swipe
    if (touchStart && touchEnd && Math.abs(touchStart - touchEnd) < 10) {
      handleOpenLightbox(mobileMainIndex, true)
    }
  }

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Mobile Slider View - Only Images */}
      <div className="sm:hidden relative">
        <div
          className="relative aspect-square rounded-2xl overflow-hidden touch-pan-y"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          <div className="relative w-full h-full">
            {mobileMedia.map((item, index) => {
              const isActive = index === mobileMainIndex
              const offset = index - mobileMainIndex

              return (
                <div
                  key={index}
                  className="absolute inset-0 w-full h-full transition-transform duration-500 ease-in-out"
                  style={{
                    transform: `translateX(${offset * 100}%)`,
                    zIndex: isActive ? 10 : 0,
                  }}
                >
                  {isActive && (
                    <button
                      type="button"
                      onClick={handleMobileImageTap}
                      className="w-full h-full relative touch-none"
                    >
                      <GalleryItem media={item} priority={index === initialMobileMainIndex} />
                    </button>
                  )}
                </div>
              )
            })}
          </div>

          {/* Counter Badge */}
          {mobileMedia.length > 1 && (
            <div className="absolute bottom-4 right-4 z-20 bg-black/70 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-sm font-medium pointer-events-none">
              {mobileMainIndex + 1} / {mobileMedia.length}
            </div>
          )}
        </div>
      </div>

      {/* Desktop Grid View - Show all media including videos */}
      <div className="hidden sm:grid grid-cols-4 gap-2">
        <button
          type="button"
          onClick={() => handleOpenLightbox(desktopMainIndex, false)}
          className="col-span-2 row-span-2 relative overflow-hidden rounded-2xl group aspect-square"
        >
          <GalleryItem media={desktopMedia[desktopMainIndex]} priority />
        </button>

        {desktopThumbnailIndices.map((itemIndex, idx) => {
          const isActive = desktopMainIndex === itemIndex
          const isLastThumbnail = idx === desktopThumbnailIndices.length - 1
          // Total shown: 1 main + 4 thumbnails = 5. Show counter only if more than 5 total
          const remainingCount = desktopMedia.length - 5
          const hasCounter = isLastThumbnail && remainingCount > 0

          return (
            <button
              key={`${desktopMedia[itemIndex].type}-${itemIndex}-${idx}`}
              type="button"
              onClick={hasCounter ? handleLastThumbnailClick : () => setDesktopMainIndex(itemIndex)}
              className={`relative overflow-hidden rounded-2xl group transition ring-2 ring-offset-2 aspect-square ${isActive ? "ring-[#D89E28] ring-offset-white" : "ring-transparent"
                }`}
            >
              <GalleryItem media={desktopMedia[itemIndex]} />
              {hasCounter && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-20">
                  <div className="bg-black/70 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-sm font-medium">
                    +{remainingCount} {remainingCount === 1 ? 'image' : 'images'}
                  </div>
                </div>
              )}
            </button>
          )
        })}
      </div>

      <div className="mt-4 flex flex-row items-center justify-between gap-2 sm:gap-3">
        {/* View all media - Left */}
        <Button
          variant="outline"
          className="hidden sm:inline-flex border-[#D89E28] text-[#D89E28] hover:bg-[#D89E28] hover:text-white sm:flex-none sm:max-w-fit text-xs sm:text-sm px-3 sm:px-4 py-2 sm:py-2 h-9"
          onClick={() => {
            // Always open lightbox with all media, starting from current desktop index
            handleOpenLightbox(desktopMainIndex, false)
          }}
        >
          View all media
        </Button>

        {/* Watch Video - Right */}
        {videos.length > 0 && (
          <>
            <Button
              className="bg-[#D89E28] hover:bg-[#C28E23] text-white border-0 flex-1 max-w-[45%] sm:flex-none sm:w-auto h-10 sm:h-11 ml-auto text-sm sm:text-base px-4 sm:px-5 rounded-md font-medium transition-colors duration-200 shadow-sm hover:shadow-md"
              onClick={() => {
                const youtubeUrl = `https://www.youtube.com/watch?v=${videos[0].url}`
                window.open(youtubeUrl, '_blank', 'noopener,noreferrer')
              }}
            >
              <svg className="h-4 w-4 sm:h-5 sm:w-5 mr-2 sm:mr-2.5" viewBox="0 0 24 24" fill="white">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
              Youtube video
            </Button>
          </>
        )}

      </div>

      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 px-4">
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 text-white hover:bg-white/20"
            onClick={handleCloseLightbox}
            aria-label="Close gallery"
          >
            <X className="h-6 w-6" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="absolute left-4 text-white hover:bg-white/20"
            onClick={handlePrev}
            aria-label="Previous media"
          >
            <ChevronLeft className="h-8 w-8" />
          </Button>

          <div className="max-w-4xl w-full">
            <LightboxItem media={images[lightboxIndex]} />
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="absolute right-4 text-white hover:bg-white/20"
            onClick={handleNext}
            aria-label="Next media"
          >
            <ChevronRight className="h-8 w-8" />
          </Button>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[0.3em] text-white/70">
            {lightboxIndex + 1} / {images.length}
          </div>
        </div>
      )}
    </section>
  )
}

type GalleryItemProps = {
  media: PropertyMedia
  priority?: boolean
}

function GalleryItem({ media, priority }: GalleryItemProps) {
  const [isVertical, setIsVertical] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  const handleImageLoad = (event: React.SyntheticEvent<HTMLImageElement>) => {
    // Check if image is vertical (height > width)
    const { naturalWidth, naturalHeight } = event.currentTarget
    if (naturalHeight > naturalWidth) {
      setIsVertical(true)
    }
  }

  if (media.type === "video") {
    const thumbnail = `https://img.youtube.com/vi/${media.url}/maxresdefault.jpg`
    return (
      <div className="relative h-full w-full overflow-hidden">
        <img
          src={thumbnail}
          alt={media.alt ?? "Property video"}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/30 transition-opacity group-hover:bg-black/50 z-10" />
        <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-[#2d2d2d] shadow-lg pointer-events-auto">
            <Play className="ml-1 h-6 w-6" />
          </span>
        </div>
      </div>
    )
  }

  const baseScale = isVertical ? 3.0 : 1.0
  const currentScale = isHovered ? baseScale * 1.05 : baseScale

  return (
    <div
      className="relative h-full w-full overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <img
        src={optimizeCloudinaryUrl(media.url || FALLBACK_IMAGE, 1000, 85)}
        alt={media.alt ?? "Property image"}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-300"
        style={{
          objectPosition: 'center',
          transform: `scale(${currentScale})`,
          transformOrigin: 'center center',
        }}
        onLoad={handleImageLoad}
        loading="lazy"
      />
    </div>
  )
}

function LightboxItem({ media }: { media: PropertyMedia }) {
  if (media.type === "video") {
    return (
      <div className="aspect-video w-full overflow-hidden rounded-xl">
        <iframe
          width="100%"
          height="100%"
          src={`https://www.youtube.com/embed/${media.url}?mute=1`}
          title={media.alt ?? "Property video"}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="rounded-xl"
        />
      </div>
    )
  }

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl">
      <img
        src={optimizeCloudinaryUrl(media.url || FALLBACK_IMAGE, 1000, 85)}
        alt={media.alt ?? "Property image"}
        className="absolute inset-0 w-full h-full object-contain"
      />
    </div>
  )
}

