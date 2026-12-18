'use client';

import AutoScroll from 'embla-carousel-auto-scroll';
import useEmblaCarousel from 'embla-carousel-react';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { RevealWrapper } from '../../../_components/Reveal/RevealWrapper';
import FunText from './FunText';

export default function Play() {
  return (
    <section
      className="flex flex-col pl-[15%] pr-[15%] gap-[192px]"
    >
      <RevealWrapper>
        <FunText />
        <BookShelf />
        <CameraRoll />
      </RevealWrapper>
    </section>
  );
}

// Books scattered around the heading. left/top/width are % of the shelf area.
const bookLayout = [
  // above the heading
  { left: 34, top: 2, width: 12, tilt: '-rotate-[8deg]' },
  { left: 54, top: 0, width: 12, tilt: 'rotate-[9deg]' },
  // either side of the heading
  { left: 17, top: 22, width: 12, tilt: '-rotate-[11deg]' },
  { left: 71, top: 24, width: 12, tilt: 'rotate-[10deg]' },
  // below the heading
  { left: 22, top: 60, width: 12, tilt: 'rotate-[12deg]' },
  { left: 37, top: 66, width: 12, tilt: '-rotate-[7deg]' },
  { left: 52, top: 65, width: 12, tilt: 'rotate-[6deg]' },
  { left: 67, top: 61, width: 12, tilt: '-rotate-[11deg]' },
];

function BookShelf() {
  return (
    <div
      id="bookshelf"
      className="flex flex-col items-center w-full scroll-mt-32"
    >
      <div className="relative w-[100vw] aspect-[16/10]">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="flex flex-col items-center gap-4">
            <h3 className="text-4xl tracking-[0.72px]">On my bookshelf</h3>
            <p className="max-w-xs text-center">
              Books that have challenged me, made me think, and made me feel.
            </p>
          </div>
        </div>
        {bookLayout.map((book, i) => (
          <Image
            key={i}
            src={`/about/books/book${i + 1}.png`}
            alt={`book ${i + 1}`}
            width={1000}
            height={1000}
            style={{
              left: `${book.left}%`,
              top: `${book.top}%`,
              width: `${book.width}%`,
            }}
            className={`absolute h-auto drop-shadow-[0_14px_24px_rgba(0,0,0,0.18)] transition-transform duration-300 hover:-translate-y-2 hover:scale-105 hover:rotate-0 motion-reduce:transition-none ${book.tilt}`}
          />
        ))}
      </div>
    </div>
  );
}

function CameraRoll() {
  const [imagesLoaded, setImagesLoaded] = useState(false);

  // Define captions for each photo - update this if you add more photos
  const photoCaptions: Record<number, string> = {
    0: 'Half Moon Bay, California',
    1: 'Copenhagen, Denmark',
    2: 'Copenhagen, Denmark',
    3: 'Stockholm, Sweden',
    4: 'Humlebaek, Denmark',
    5: 'Pebble Beach, California',
    6: 'Half Moon Bay, California',
    7: 'Mount Tam, California',
    8: 'Santa Barbara, California',
    9: 'Kamakura, Japan',
    10: 'Hiroshima, Japan',
    11: 'Arashiyama, Japan',
  };

  // Get the total number of photos based on the highest index in photoCaptions
  const totalPhotos = Math.max(...Object.keys(photoCaptions).map(Number)) + 1;

  // Generate carousel photos array in correct numeric order (0, 1, 2, ...)
  const carouselPhotos = Array.from({ length: totalPhotos }, (_, i) => ({
    imgUrl: `/about/photoCarousel/photo${i}.png`,
    imgCaption: photoCaptions[i] || `Photo ${i}`,
  }));

  // Duplicate photos for seamless infinite scrolling
  const duplicatedPhotos = [...carouselPhotos, ...carouselPhotos];

  // Preload all images
  useEffect(() => {
    const preloadImages = async () => {
      const imagePromises = carouselPhotos.map((photo) => {
        return new Promise<void>((resolve) => {
          const img = new window.Image();
          img.onload = () => resolve();
          img.onerror = () => resolve(); // Resolve even on error to not block
          img.src = photo.imgUrl;
        });
      });

      await Promise.all(imagePromises);
      setImagesLoaded(true);
    };

    preloadImages();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [emblaRef, _] = useEmblaCarousel(
    { 
      loop: true,
      watchDrag: imagesLoaded,
    },
    [
      AutoScroll({
        playOnInit: imagesLoaded,
        speed: 1.5,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
        startDelay: 0,
      }),
    ]
  );

  return (
    <div className="flex flex-col items-center gap-20 pb-[80px]">
      <div className="flex flex-col items-center gap-4 w-full">
        <h3 className="text-4xl tracking-[0.72px]">From my camera roll</h3>
        <p>
          Capturing the beauty of the world through film and practicing the art
          of noticing
        </p>
      </div>

      <div className="overflow-hidden w-[100vw]" ref={emblaRef}>
        <div className="flex gap-0 pl-[40px]">
          {duplicatedPhotos.map((slide, index) => (
            <CarouselSlide
              key={index}
              imgUrl={slide.imgUrl}
              imgCaption={slide.imgCaption}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

type CarouselSlideProps = {
  imgUrl: string;
  imgCaption: string;
};

function CarouselSlide({ imgUrl, imgCaption }: CarouselSlideProps) {
  return (
    <div className="flex-none ml-10 group relative shrink-0">
      <Image
        src={imgUrl}
        alt="photography image"
        width={1000}
        height={1000}
        className="h-[360px] w-auto rounded-lg z-20 block"
        unoptimized
        loading="eager"
        priority={false}
      />
      <h4 className="text-center font-spaceGrotesk pt-2 transition-all opacity-0 -translate-y-8 group-hover:opacity-100 group-hover:translate-y-0 z-10 relative">
        {imgCaption}
      </h4>
    </div>
  );
}
