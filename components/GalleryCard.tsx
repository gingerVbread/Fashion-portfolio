import Image from 'next/image';

type GalleryCardProps = {
  src: string;
  span?: string;
};

function GalleryCard({ src, span }: GalleryCardProps) {
  return (
    <div
      className={`
        relative h-full w-full overflow-hidden
        ${span}
      `}
    >
      <Image src={src} alt="" fill className="object-cover" />
    </div>
  );
}

export default GalleryCard;
