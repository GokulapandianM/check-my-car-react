"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";

interface PhotoGalleryProps {
  photos: string[];
}

export function PhotoGallery({ photos }: PhotoGalleryProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  if (photos.length === 0) {
    return <p className="text-[13.5px] text-muted-foreground">No photos were attached to this inspection.</p>;
  }

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {photos.map((photo, index) => (
          <button
            key={photo}
            type="button"
            onClick={() => setOpenIndex(index)}
            className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border transition-opacity hover:opacity-80"
          >
            {/* Presigned MinIO URLs — not a domain Next/Image is configured
                to optimize, and they expire, so skip optimization entirely. */}
            <Image src={photo} alt="" fill unoptimized className="object-cover" />
          </button>
        ))}
      </div>

      <Dialog open={openIndex !== null} onOpenChange={(open) => !open && setOpenIndex(null)}>
        <DialogContent className="max-w-xl gap-0 overflow-hidden rounded-xl p-0">
          {openIndex !== null && (
            <div className="relative">
              <div className="relative aspect-video bg-gray-100">
                <Image src={photos[openIndex]} alt="" fill unoptimized className="object-contain" />
              </div>
              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() =>
                      setOpenIndex((i) => (i === null ? i : (i - 1 + photos.length) % photos.length))
                    }
                    className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 shadow-sm"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() => setOpenIndex((i) => (i === null ? i : (i + 1) % photos.length))}
                    className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 shadow-sm"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
