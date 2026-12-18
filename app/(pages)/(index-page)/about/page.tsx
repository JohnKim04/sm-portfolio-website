'use client';
import Bio from './_components/Bio/Bio';
import OriginStory from './_components/OriginStory/OriginStory';
import Hobbies from './_components/Hobbies/Hobbies';
import Philosophy from './_components/Philosophy/Philosophy';
// import Writing from './_components/Writing/writing'

export default function About() {
  return (
    <main
      className="flex flex-col overflow-x-clip relative gap-40 pb-10 text-black bg-white font-dm-sans"
    >
      <Bio />
      <OriginStory />
      <Philosophy />
      <Hobbies />
      {/* <Writing /> */}
    </main>
  );
}