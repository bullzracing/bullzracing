import type { ImgHTMLAttributes } from 'react';
import type { OptimizedImageSource } from './imageSources';

interface OptimizedImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  sources?: OptimizedImageSource[];
  pictureClassName?: string;
}

export default function OptimizedImage({
  sources = [],
  pictureClassName,
  ...imageProps
}: OptimizedImageProps) {
  return (
    <picture className={pictureClassName}>
      {sources.map((source, index) => (
        <source key={index} {...source} />
      ))}
      <img {...imageProps} />
    </picture>
  );
}
