import TextCard, {
  TextCardProps,
} from '@/app/(pages)/_components/TextCard/TextCard';
import { RevealWrapper } from '@/app/(pages)/(index-page)/_components/Reveal/RevealWrapper';
import HeadingBody from '../../../_components/HeadingBody/HeadingBody';

export default function TheWork() {
  const textCardElements: TextCardProps[] = [
    {
      number: '01',
      header: 'Agent in FigJam and Slides',
      body: 'Moving teams forward from early exploration to polished presentation.',
    },
    {
      number: '02',
      header: 'Connectors & Skills in Slides',
      body: 'Giving agents more context and users more control.',
    },
    {
      number: '03',
      header: 'Figma x Hello Kitty® and Friends',
      body: 'Making collaboration across design and code more joyful.',
    },
  ];

  return (
    <section>
      <RevealWrapper>
        <h3>Selected work</h3>
        <div className="flex gap-8 pt-4">
          {textCardElements.map((card, index) => (
            <TextCard {...card} key={index} />
          ))}
        </div>
      </RevealWrapper>
    </section>
  );
}
