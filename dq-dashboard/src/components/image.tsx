import { Placeholder } from '@/assets/images'
import { type ImgHTMLAttributes } from 'react'

interface ImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  item: string
  alt: string
  width?: number
  height?: number
  title?: string
}

const Image: React.FC<ImageProps> = ({ item, alt, width, height, title, ...props }) => {
  return (
    <img
      src={item ? `${item}?w=${width}&h=${height}&fit=crop&q=80&auto=format` : Placeholder}
      alt={alt}
      width={width}
      height={height}
      title={title}
      onError={(e: React.SyntheticEvent<HTMLImageElement, Event>) => {
        e.currentTarget.onerror = null
        e.currentTarget.src = Placeholder
      }}
      {...props}
    />
  )
}

export default Image
