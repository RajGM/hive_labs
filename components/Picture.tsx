import Image from 'next/image';
import { images } from '@/lib/images';

type Props = { id: string; sizes: string; alt?: string; className?: string; preload?: boolean; blur?: boolean };

/** One picture by its id in content/assets.json. `sizes` tells phones and desktops which file to download. */
export function Picture({ id, sizes, alt, className, preload = false, blur = false }: Props) {
  const picture = images[id];
  if (!picture) throw new Error(`No picture with the id "${id}". Run "npm run images" after changing content/assets.json.`);
  return (
    <Image
      src={picture.src}
      alt={alt ?? picture.alt}
      sizes={sizes}
      className={className}
      quality={blur ? 70 : 80}
      preload={preload}
      placeholder={blur && !picture.vector ? 'blur' : 'empty'}
      unoptimized={picture.vector}
    />
  );
}
