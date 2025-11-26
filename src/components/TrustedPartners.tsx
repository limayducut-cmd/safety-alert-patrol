'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';

const TrustedPartners: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (scrollContainer) {
      const scrollContent = scrollContainer.firstElementChild;
      if (scrollContent) {
        scrollContainer.appendChild(scrollContent.cloneNode(true));
      }
    }
  }, []);

  const logos = [
    { src: '/relume.png', alt: 'Relume logo' },
    { src: '/webflow.png', alt: 'Webflow logo' },
    { src: '/relume.png', alt: 'Relume logo' },
    { src: '/webflow.png', alt: 'Webflow logo' },
    { src: '/relume.png', alt: 'Relume logo' },
    { src: '/webflow.png', alt: 'Webflow logo' },
  ];

  return (
    <section className="bg-[#e5eaef] py-20 overflow-hidden">
      <div className="max-w-[1280px] mx-auto">
        <div className="text-center mb-12">
          <p className="font-serif text-[20px] font-bold leading-[1.6] text-[#0d0b00]">
            Trusted by schools and churches nationwide
          </p>
        </div>
        <div
          ref={scrollRef}
          className="flex overflow-hidden"
        >
          <div className="flex animate-marquee">
            {logos.map((logo, index) => (
              <div key={index} className="w-[200px] h-[56px] mx-8 flex items-center justify-center">
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={134}
                  height={36}
                  priority
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustedPartners;