import LoadingImage from '@/app/(pages)/_components/LoadingImage/LoadingImage';
import { ImageWithModal } from '@/app/(pages)/_components/ImageModal/ImageModal';
import Image from 'next/image';
import ScrollArrow, {
  ScrollArrowProps,
} from '@/app/(pages)/(index-page)/_components/Landing/ScrollArrow';

export default function Landing() {
  const scrollArrowProps: ScrollArrowProps = {
    sectionId: 'Overview',
  };

  return (
    <section
      className="flex flex-col h-[100vh] items-center justify-start gap-5 relative mx-[calc(50%-50vw)] -mt-[80px] pt-[calc(80px+2.5rem)] overflow-hidden"
      style={{
        backgroundColor: '#4E4BFD',
      }}
    >
      <ImageWithModal
        src="/figma/figmaTile.webp"
        alt="Figma Logo"
        width={100}
        height={100}
        className="h-[30px] w-auto z-10"
      />
      <h2 className="text-center text-white w-[1000px]">
        Bringing context to the canvas
      </h2>
      <h4 className="text-white text-center">3 min read</h4>
      <LoadingImage
        src="/figma/figmaTile.png"
        width={1000}
        height={1000}
        alt="Figma Desktop Mockup"
        className="w-[1120px] -mb-[100px]"
      />
      <div className="absolute top-[85vh] z-50">
        <ScrollArrow {...scrollArrowProps} />
      </div>
    </section>
  );
}