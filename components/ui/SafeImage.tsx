'use client'

import Image from 'next/image'

type SafeImageProps = React.ComponentProps<typeof Image>

export function SafeImage(props: SafeImageProps) {
  return <Image {...props} onError={() => {}} />
}
