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
        width: 400,
        height: 120,
      },
      navbar: {
        width: 120,
        height: 36,
      },
    };

    const config = sizeConfig[size];

    return (
      <div ref={ref} className={className}>
        <Image
          src="/images/full-logo-no-bg.png"
          alt="Savify"
          width={config.width}
          height={config.height}
          className="object-contain"
          priority
        />
      </div>
    );
  }
);

AnimatedLogo.displayName = 'AnimatedLogo';

export default AnimatedLogo;
