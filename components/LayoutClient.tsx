'use client';

import { useState } from 'react';
import DropMenu from './DropMenu';
import NavBar from './NavBar';
import { AnimatePresence } from 'motion/react';

type layoutClientProps = {
  children: React.ReactNode;
};

function LayoutClient({ children }: layoutClientProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <div>
      <NavBar setIsMenuOpen={setIsMenuOpen} isMenuOpen={isMenuOpen} />
      <AnimatePresence mode="wait">{isMenuOpen && <DropMenu />}</AnimatePresence>
      <main>{children}</main>
    </div>
  );
}

export default LayoutClient;
