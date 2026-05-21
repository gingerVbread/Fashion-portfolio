'use client';

import { motion } from 'motion/react';
import Link from 'next/link';

const LINKS = [
  { name: 'Home', href: 'home' },
  { name: 'About', href: 'about' },
  { name: 'Looks', href: 'looks' },
  { name: 'Shots', href: 'shots' },
  { name: 'Contact Me', href: 'contact' },
];

function DropMenu() {
  return (
    <motion.div
      initial={{ y: '-100%' }}
      animate={{ y: 0 }}
      exit={{ y: '-100%' }}
      transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1] }}
      className="bg-foreground fixed top-0 left-0 right-0 h-screen w-full z-40"
    >
      <ul className="flex flex-col gap-4 items-center justify-center h-full text-2xl">
        {LINKS.map((link) => (
          <li key={link.href} className="text-background text-9xl font-main uppercase w-full text-center">
            <Link className="hover:bg-primary-accent hover:text-foreground w-full inline-block py-6" href={link.href}>
              {link.name}
            </Link>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export default DropMenu;
