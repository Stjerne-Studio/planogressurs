import Image from "next/image"

import { heroDefaults } from "@/lib/home-content"
import { editorImage } from "@/lib/media"

/** The front page's big picture, chosen in Stjerne Editor (the Hero block); today's picture until then. */
export function HeroReel({ image, alt }: { image: string; alt: string }) {
  const { src, unoptimized } = editorImage(image, heroDefaults.image)
  return (
    <div className="absolute inset-0">
      <Image
        src={src}
        alt={alt}
        fill
        priority
        sizes="100vw"
        quality={100}
        unoptimized={unoptimized}
        className="hero-drift object-cover"
      />
    </div>
  )
}
