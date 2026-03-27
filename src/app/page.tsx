import { ShootingStars } from './components/ui/shooting-stars';
import { StarsBackground } from './components/ui/stars-background';

import { Module1, Module2, Module3, Module4 } from './components/homepageModule/index'
import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'Nebulai',
  description: 'Nebul Ai',
};
export default function Page() {


  return (
    <div className=' bg-black'>
      <div className=' fixed w-screen h-screen left-0 top-0 -z-10'>
        <ShootingStars />
        <StarsBackground />
      </div>
      <div className="relative w-full">
        <section className="sticky top-0  z-10">
          <Module1 />
        </section>
        <section className="sticky top-0 h-screen z-20  ">
          <Module2 />
        </section>
        <section className="sticky lg:top-0 lg:h-screen  z-30 ">
          <Module3 />
        </section>
        <section className="sticky lg:top-0  z-40">
          <Module4 />
        </section>
      </div>
    </div>
  );
}
