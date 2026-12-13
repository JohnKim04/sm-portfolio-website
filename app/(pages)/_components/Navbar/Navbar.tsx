'use client';

import { usePathname } from 'next/navigation';
import NavItem from './NavItem';
import { useDisplayNav } from '../../_hooks/useDisplayNav';

export default function Navbar() {
  const pathname = usePathname();

  const bgColor = 'bg-black';

  const isAbout = pathname === '/about';
  const isPlay = pathname === '/play';
  const isWork = !isAbout && !isPlay && pathname !== '/login';
  const animatePill = pathname === '/' || pathname === '/about' || pathname === '/play';

  // /play is white for now. If it goes dark again, restore:
  // const idleText = isPlay ? 'text-white' : 'text-black';
  const idleText = 'text-black';

  const bgAboutText = isAbout ? bgColor : '';
  const bgAboutTextColor = isAbout ? 'text-white' : idleText;

  const bgWorkText = isWork ? bgColor : '';
  const bgWorkTextColor = isWork ? 'text-white' : idleText;

  const bgPlayText = isPlay ? bgColor : '';
  const bgPlayTextColor = isPlay ? 'text-white' : idleText;

  const invisible = pathname === '/login';

  const isVisible = useDisplayNav();

  const navItems = [
    {
      href: '/',
      label: 'Work',
      bgColor: bgWorkText,
      textColor: bgWorkTextColor,
    },
    {
      href: '/about',
      label: 'About',
      bgColor: bgAboutText,
      textColor: bgAboutTextColor,
    },
    {
      href: '/play',
      label: 'Play',
      bgColor: bgPlayText,
      textColor: bgPlayTextColor,
    },
    {
      href: 'https://drive.google.com/file/d/1iWHeb_M7NPPgxQrANJpO_P6_7xIW5EB-/view',
      label: 'Resume',
      bgColor: '',
      newTab: true,
      textColor: idleText,
    },
  ];

  return !invisible ? (
    <header
  className={`fixed top-0 z-50 flex w-full justify-center bg-transparent pt-6 transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
    >
      <nav
        className={`flex items-center justify-center w-fit bg-white/40 backdrop-blur-[32px] border border-white/20 ${idleText} rounded-full font-dm-sans shadow-navbar`}
      >
        <ul className="flex items-center gap-6 p-2 h-[64px] font-dm-sans text-xl leading-none">
          {navItems.map((item, index) => (
            <NavItem key={item.href} {...item} animatePill={animatePill} customSpacing={index === 0 ? '-mr-3' : ''} />
          ))}
        </ul>
      </nav>
    </header>
  ) : null;
}
