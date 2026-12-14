import Image from "next/image"

import { heroDefaults } from "@/lib/home-content"
import { editorImage } from "@/lib/media"

/** The front page's big picture, chosen in Stjerne Editor (the Hero block); today's picture until then. */
export function HeroReel({ image, alt, editing }: { image: string; alt: string; editing?: boolean }) {
  const { src, unoptimized } = editorImage(image, heroDefaults.image)
  return (
    <div data-stjerne-edit={editing ? "image alt" : undefined} className="absolute inset-0">
      <Image
        src={src}
        alt={alt}
        fill
        priority
        sizes="100vw"
        quality={80}
        unoptimized={unoptimized}
        className="hero-drift object-cover"
      />
    </div>
  )
}
