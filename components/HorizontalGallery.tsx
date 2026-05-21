'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

import GalleryGrids from './GalleryGrids';
import About from './About';

function HorizontalGallery() {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const aboutScale = useTransform(scrollYProgress, [0.7, 1], [0.3, 1]);

  /*
    PHASE 1
    Gallery movement
  */

  const galleryX = useTransform(scrollYProgress, [0, 0.8], ['0vw', '-55vw']);

  /*
    PHASE 2
    Entire scene switch
  */

  const sceneX = useTransform(scrollYProgress, [0.35, 1], ['0vw', '-100vw']);

  return (
    <section ref={sectionRef} className="relative h-[600vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* ENTIRE WORLD */}
        <motion.div style={{ x: sceneX }} className="flex h-full w-max">
          {/* SCENE 1 */}
          <section className="relative h-screen w-screen shrink-0 overflow-hidden">
            <div className="flex h-full flex-col">
              {/* HERO */}
              <div className="shrink-0 px-8 pt-40">
                <h1 className="font-main mb-5 text-8xl uppercase leading-none">
                  Style is the <br />
                  Language.
                  <br />
                  Africa is the Story.
                </h1>
              </div>

              {/* GALLERY AREA */}
              <div className="relative flex-1 overflow-hidden">
                <motion.div style={{ x: galleryX }} className="flex h-full w-max">
                  <div className="h-full w-[150vw] shrink-0 pb-8">
                    <GalleryGrids />
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* SCENE 2 */}
          <About aboutScale={aboutScale} />
        </motion.div>
      </div>
    </section>
  );
}

export default HorizontalGallery;
