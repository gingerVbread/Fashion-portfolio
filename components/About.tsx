import Image from 'next/image';
import { motion, MotionValue } from 'motion/react';

type AboutProps = {
  aboutScale: MotionValue<number>;
};

function About({ aboutScale }: AboutProps) {
  return (
    <div className="flex h-screen w-screen items-start justify-center bg-obsidian">
      <motion.section style={{ scale: aboutScale }} className="h-screen w-full max-w-350 px-6 lg:px-10">
        <div className="grid h-full grid-cols-1 gap-8 lg:grid-cols-[0.9fr_0.7fr] items-center">
          {/* IMAGE */}
          <div className="relative w-full h-[50vh] lg:h-[95vh]">
            <Image src="/images/1.jpg" alt="" fill className="object-cover" />
          </div>

          {/* TEXT */}
          <div className="flex flex-col justify-center pt-2">
            <div className="space-y-3">
              <div className="h-0.5 w-full bg-[#7a7065]" />
              <div className="h-px w-full bg-[#7a7065]" />
            </div>

            <div className="mt-6 space-y-6">
              <h2 className="font-main text-4xl uppercase leading-none md:text-6xl">
                Populaire
                <br />
                Dans L&apos;âme
              </h2>

              <div className="h-px w-full bg-[#7a7065]" />

              <p className="max-w-150 font-body text-base leading-relaxed md:text-lg">
                African heritage, street culture, luxury, and cinematic storytelling merged into a modern fashion
                experience. Every frame is intentional. Every silhouette speaks.
              </p>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}

export default About;
