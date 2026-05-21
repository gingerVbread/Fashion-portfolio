import GalleryCard from './GalleryCard';

const images = [
  {
    id: 1,
    src: '/images/1.jpg',
    span: 'row-span-2',
  },
  {
    id: 2,
    src: '/images/2.jpg',
    span: 'row-span-1',
  },
  {
    id: 3,
    src: '/images/3.jpg',
    span: 'row-span-1',
  },
  {
    id: 4,
    src: '/images/4.jpg',
    span: 'row-span-2',
  },
  {
    id: 5,
    src: '/images/5.jpg',
    span: 'row-span-1',
  },
  {
    id: 6,
    src: '/images/6.jpg',
    span: 'row-span-1',
  },
  {
    id: 7,
    src: '/images/1.jpg',
    span: 'row-span-2',
  },
  {
    id: 8,
    src: '/images/2.jpg',
    span: 'row-span-1',
  },
  {
    id: 9,
    src: '/images/3.jpg',
    span: 'row-span-1',
  },
];

function GalleryGrids() {
  return (
    <div
      className="grid
        h-full
        auto-rows-[1fr]
        grid-cols-5
        gap-4"
    >
      {images.map((image) => (
        <GalleryCard key={image.id} src={image.src} span={image.span} />
      ))}
    </div>
  );
}

export default GalleryGrids;
