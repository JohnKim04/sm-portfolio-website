import type { Metadata } from 'next';
import Play from './_components/Play/Play';

export const metadata: Metadata = {
  title: 'Play',
};

export default function PlayPage() {
  return (
    // Dark theme, kept for reuse: bg-dark-bg text-white
    <main className="flex min-h-screen flex-col overflow-x-clip bg-white pt-32 font-dm-sans text-black">      <Play />
    </main>
  );
}
