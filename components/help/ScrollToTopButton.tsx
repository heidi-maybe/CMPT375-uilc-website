// components/help/ScrollToTopButton.tsx
'use client';

import Image from 'next/image';
import Link from 'next/link';

const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
  e.preventDefault();
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};

export function ScrollToTopButton() {
  return (
    <div className="my-20">
      <div className="flex justify-center items-center">
        <Image
          src="/images/up-arrow.png"
          alt="Up arrow in a circle."
          width={30}
          height={30}
        />
      </div>
      <div className="flex justify-center items-center">
        <Link
          href="#top"
          onClick={(e) => scrollToSection(e, 'top')}
          className="text-[var(--color-primary)] text-xl font-medium underline"
        >
          Scroll to top
        </Link>
      </div>
    </div>
  );
}