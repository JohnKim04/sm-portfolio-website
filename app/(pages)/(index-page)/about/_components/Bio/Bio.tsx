import Image from 'next/image';
import { RevealWrapper } from '../../../_components/Reveal/RevealWrapper';

export default function Bio() {
  const floatingImages = [
    {
      src: '/landing/shapes/4star.png',
      className:
        'w-[100px] h-auto absolute bottom-[-13%] left-[-2%] hover:rotate-180 transition-transform duration-700 animate-load-rotate-full z-[11]',
    },
    {
      src: '/landing/shapes/cloud.png',
      className:
        'w-[100px] h-auto absolute top-[40%] right-[-8%] hover:rotate-180 transition-transform duration-700 animate-load-rotate-full z-0',
    },
    {
      src: '/landing/shapes/star2.png',
      className:
        'w-[100px] h-auto absolute top-[-5%] left-[-11%] hover:rotate-180 transition-transform duration-700 animate-load-rotate-full',
    },
    {
      src: '/landing/shapes/spade.png',
      className:
        'w-[100px] h-auto absolute top-[-1%] right-[5%] hover:rotate-180 transition-transform duration-700 animate-load-rotate-full',
    },
  ];
  return (
    <RevealWrapper>
      <section className="flex px-[13%] pt-[30vh] h-[80vh] gap-[118px]">
        {floatingImages
          .slice(3, 4)
          ?.map((image, index) => (
            <Image
              src={image.src}
              width={1000}
              height={1000}
              alt="floating star :)"
              className={image.className}
              key={index}
            />
          ))}

        <div className="flex relative w-[40%] h-full -mt-14 items-start">
          <Image
            src="/about/SamTMah.png"
            alt="Sam Photo"
            width={1000}
            height={1000}
            className="w-auto max-w-[371px] min-w-[240px] h-auto self-start z-10"
          />

          {floatingImages
            .slice(0, 3)
            ?.map((image, index) => (
              <Image
                src={image.src}
                width={1000}
                height={1000}
                alt="floating star :)"
                className={image.className}
                key={index}
              />
            ))}
        </div>

        <div className="flex flex-col gap-6 w-[60%]">
          <h3 className="text-4xl tracking-[0.72px]">Hi, I'm Sam!</h3>
          <p>
            I'm starting my career at Figma, where I currently lead product design for FigJam, the collaborative canvas for brainstorming and planning. I've owned everything from traditional feature work to eval pipelines to hillclimbing quality efforts. I've also touched other surfaces across our Collab Tools products, including Figma Slides and Specs.<br></br>{' '}
            <br></br>In my first year of full-time experience, I've learned how to run with ambiguity, wear many hats, re-engineer my workflows, and ship work in a fast-paced environment. I'm energized by mission-driven opportunities that allow me to solve meaningful problems and I love collaborating with cross-functional teams to create delightful experiences.
          </p>
        </div>
      </section>
    </RevealWrapper>
  );
}
