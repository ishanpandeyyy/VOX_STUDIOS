import Image from "next/image"
import Link from "next/link"

interface StudioLogoProps {
  size?: "small" | "medium" | "large"
  withText?: boolean
}

const StudioLogo = ({ size = "medium", withText = false }: StudioLogoProps) => {
  const dimensions = {
    small: { width: 50, height: 50 },
    medium: { width: 80, height: 80 },
    large: { width: 140, height: 140 },
  }

  return (
    <Link href="/" className="flex items-center">
      <div className="relative overflow-hidden rounded-none">
        <Image
          src="/images/vox-logo-neon.png"
          alt="VOX Studios"
          width={dimensions[size].width}
          height={dimensions[size].height}
          className="object-contain"
          priority
        />
      </div>
    </Link>
  )
}

export default StudioLogo
