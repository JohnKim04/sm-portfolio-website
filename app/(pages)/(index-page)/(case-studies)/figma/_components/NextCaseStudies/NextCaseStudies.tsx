import { RevealWrapper } from '@/app/(pages)/(index-page)/_components/Reveal/RevealWrapper';
import CoinbaseCaseStudyThumbnail from '../../../_components/OtherCaseStudies/CoinbaseOtherCaseStudy';
import RedditCaseStudyThumbnail from '../../../_components/OtherCaseStudies/RedditOtherCaseStudy';

export default function NextCaseStudies() {
  return (
    <section className="flex flex-col gap-10">
      <RevealWrapper>
        <h2>Discover More</h2>
        <div className="flex justify-around gap-8">
          <CoinbaseCaseStudyThumbnail />
          <RedditCaseStudyThumbnail />
        </div>
      </RevealWrapper>
    </section>
  );
}
