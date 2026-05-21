'use client';
import { List, X } from '@phosphor-icons/react';
import { motion } from 'motion/react';
import Link from 'next/link';

type NavBarProps = {
  setIsMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isMenuOpen: boolean;
};

function NavBar({ setIsMenuOpen, isMenuOpen }: NavBarProps) {
  return (
    <div className="fixed top-0 inset-x-0 z-200  flex justify-between items-center px-8 py-5">
      <Link href="/">
        <p className={`text-xl transition-colors duration-300 ${isMenuOpen ? 'hidden' : null}`}>DxnielStyles</p>
      </Link>
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="cursor-pointer relative z-600"
        onClick={() => setIsMenuOpen((prev) => !prev)}
      >
        {!isMenuOpen ? <List className="h-6 w-6" /> : <X className="h-6 w-6 text-background" />}
      </motion.button>
    </div>
  );
}

export default NavBar;
