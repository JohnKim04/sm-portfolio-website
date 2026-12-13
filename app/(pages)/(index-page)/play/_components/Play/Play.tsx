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

// Resting tilt for each book, in reading order
const bookTilts = [
  '-rotate-[5deg]',
  'rotate-[3deg]',
  '-rotate-[2deg]',
  'rotate-[6deg]',
  'rotate-[4deg]',
  '-rotate-[6deg]',
  'rotate-[2deg]',
  '-rotate-[3deg]',
];

function BookShelf() {
  return (
    <div
      id="bookshelf"
      className="flex flex-col items-center gap-20 w-full scroll-mt-32"
    >
      <div className="flex flex-col items-center gap-4 w-full">
        <h3 className="text-4xl tracking-[0.72px]">On my bookshelf</h3>
        <p>
          Books that inspired me, made me think, and made me feel
        </p>
      </div>
      <div className="grid w-full grid-cols-4 px-6 gap-x-8 gap-y-24 md:px-12 md:gap-x-16 lg:px-20 lg:gap-x-28">
        {bookTilts.map((_, i) => (
          <Image
            key={i}
            src={`/about/books/book${i + 1}.png`}
            alt={`book ${i + 1}`}
            width={1000}
            height={1000}
            className={`h-auto w-full transition-transform duration-300 hover:-translate-y-2 hover:rotate-0 motion-reduce:transition-none ${bookTilts[i]}`}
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
