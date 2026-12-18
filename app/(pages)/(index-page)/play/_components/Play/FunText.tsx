'use client';
import { Instrument_Serif } from 'next/font/google';

const instrumentSerif = Instrument_Serif({ subsets: ['latin'], weight: '400' });

export default function FunText() {
  const scrollToBookshelf = () => {
    document
      .getElementById('bookshelf')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="flex flex-col items-center gap-10">
      <div>
        <p
          className={`${instrumentSerif.className} text-[80px] tracking-[1.6px] text-center hover:cursor-pointer`}
          onClick={scrollToBookshelf}
        >
          How I wander in my free time
        </p>
      </div>
      <Line />
    </div>
  );
}

function Line() {
  return (
    <div className="h-[200px] w-full mt-16 mb-16">
      <div className="h-[200px] w-full relative flex justify-center overflow-hidden animate-grow">
        <div className="h-[200px] w-[1px] bg-black absolute"></div>
      </div>
    </div>
  );
}
