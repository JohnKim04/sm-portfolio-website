import { RevealWrapper } from '@/app/(pages)/(index-page)/_components/Reveal/RevealWrapper';
import HeadingBody from '../../../_components/HeadingBody/HeadingBody';
import Image from 'next/image';

export default function Summary() {
  const responsibilities = [
    'Interaction design',
    'Visual design',
    'Evals & hillclimbing',
    'Specs & documentation',
    'Developer handoff',
  ].join('\n');

  const partners = [
    'Product',
    'UX Research',
    'Data Science',
    'Copywriting',
    'Engineering',
  ].join('\n');

  return (
    <section className="flex flex-col gap-10">
      <RevealWrapper>
        <div className="grid grid-cols-3 grid-rows-2 gap-10">
          <HeadingBody h="My Role" p="Lead Product Designer" />
          <HeadingBody h="Timeline" p="March - Present" />
          <HeadingBody h="Team" p="FigJam, Figma Slides" />
          <div>
            <HeadingBody h="Tools" p="Figma, Codex, Claude, Linear" />
            <Image
              src="/figma/tools.png"
              alt="Tools Used"
              width={200}
              height={40}
              className="mt-2 h-[40px] w-auto"
            />
          </div>
          <HeadingBody h="Responsibilities" p={responsibilities} />
          <HeadingBody h="Partners" p={partners} />
        </div>
        <div className="mt-20">
          <HeadingBody
            h="Context"
            p={`FigJam empowers teams to build better products, together. Define ideas, align on decisions, and move work forward. Figma Slides makes it easier than ever for teams to co-create narratives and engage audience. \n\nThese companion tools within Figma work together to take teams from open-ended brainstorming to polished presentations and support real-time multiplayer collaboration.`}
          />
        </div>
        {/* <div className="mt-20">
          <HeadingBody
            h="Where I come in"
            p={`During the summer of 2025, I had the opportunity to intern on CDS. It was my first time doing systems design work, and I was able to become a more wholistic product designer with an expand skillset and a systems thinking approach. I collaborated with several XFN partners on three projects over the course of 12-weeks, two of which were shipped during my internship, and one which is on the roadmap to be shipped during Q4.`}
          />
        </div> */}
      </RevealWrapper>
    </section>
  );
}
