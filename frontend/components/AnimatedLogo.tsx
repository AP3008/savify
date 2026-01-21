'use client';

import { forwardRef } from 'react';
import Image from 'next/image';

interface AnimatedLogoProps {
  size?: 'large' | 'navbar';
  className?: string;
}

const AnimatedLogo = forwardRef<HTMLDivElement, AnimatedLogoProps>(
  ({ size = 'large', className = '' }, ref) => {
    const sizeConfig = {
      large: {
        imageSize: 100,
        textSize: 'text-7xl md:text-8xl',
        spacing: '-ml-2',
      },
      navbar: {
        imageSize: 36,
        textSize: 'text-2xl',
        spacing: '-ml-1',
      },
    };

    const config = sizeConfig[size];

    return (
      <div
        ref={ref}
        className={`flex items-center ${className}`}
      >
        {/* S Logo Image */}
        <Image
          src="/logo-savify-no-background.png"
          alt="S"
          width={config.imageSize}
          height={config.imageSize}
          className="object-contain"
          priority
        />

        {/* "avify" text in League Spartan */}
        <span
          className={`font-league-spartan font-bold text-white ${config.textSize} ${config.spacing} tracking-tight`}
        >
          avify
        </span>
      </div>
    );
  }
);

AnimatedLogo.displayName = 'AnimatedLogo';

export default AnimatedLogo;
