import Landing from './_components/Landing/Landing'
import Confidentiality from './_components/Confidentiality/Confidentiality';
import Summary from './_components/Summary/Summary';
import TheWork from './_components/TheWork/TheWork';
import Impact from './_components/Impact/Impact';
import Reflection from './_components/Reflection/Reflection';
import PhotoCarousel from './_components/PhotoCarousel/PhotoCarousel';
import DividerLine from '../_components/DividerLine/DividerLine';
import NextCaseStudies from './_components/NextCaseStudies/NextCaseStudies';
import TableOfContents from '../_components/TableOfContents/TableOfContents';

export default function FigmaCaseStudy() {
  const pageContents = [
    { sectionName: 'Overview', level: 0 },
    { sectionName: 'The Work', level: 0 },
    { sectionName: 'Impact', level: 0 },
    { sectionName: 'Reflection', level: 0 },
  ];

  return (
    <main className="bg-white text-black flex flex-col px-case-study gap-20 pt-[80px] overflow-x-clip">
      <TableOfContents sections={pageContents} />
      <Landing />
      <Confidentiality />
      <section id="Overview">
        <Summary />
      </section>
      <section id="The Work">
        <TheWork />
      </section>
      {/* <section id="Impact">
        <Impact />
      </section> */}
      {/* <section id="Reflection">
        <Reflection />
      </section> */}
      {/* <PhotoCarousel /> */}
      <DividerLine />
      <NextCaseStudies />
    </main>
  );
}