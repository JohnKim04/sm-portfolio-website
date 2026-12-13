import type { Metadata } from 'next';
import Play from './_components/Play/Play';

export const metadata: Metadata = {
  title: 'Play',
};

export default function PlayPage() {
  return (
    <main className="flex min-h-screen flex-col overflow-x-clip bg-dark-bg pt-32 font-dm-sans text-white">
      <Play />
    </main>
  );
}
