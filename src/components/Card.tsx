"use client";

import Image from "next/image";
import { ChevronRight } from '@mui/icons-material';
import * as Icons from '@mui/icons-material';

interface CardProps {
  title: string;
  description: string;
  action?: string;
  imgCard?: string;
  variant?: "image" | "icon";
  tagline?: string;
  iconName?: string;
  iconColor?: string;
}

export default function Card({
  title,
  description,
  action,
  imgCard,
  variant = "image",
  tagline,
  iconName,
  iconColor,
}: CardProps) {
  const isImageVariant = variant === "image";
  const isIconVariant = variant === "icon";

  const IconComponent = iconName ? Icons[iconName as keyof typeof Icons] : null;

  return (
    <div
      className={`relative overflow-hidden ${
        isImageVariant
          ? "rounded-[32px]"
          : "rounded-[24px] border border-[#e0e0e0] bg-white"
      }`}
    >
      {isImageVariant && imgCard && (
        <>
          <Image
            src={imgCard}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            style={{ objectFit: "cover" }}
            className="pointer-events-none"
          />
          <div className="absolute inset-0 bg-black bg-opacity-40" />
        </>
      )}
      <div
        className={`relative p-4 sm:p-6 md:p-8 flex flex-col ${
          isImageVariant ? "gap-4 sm:gap-6 h-full" : "gap-3 sm:gap-4"
        }`}
      >
        {isIconVariant && IconComponent && (
          <div className="mb-4">
            <IconComponent style={{ fontSize: '48px', color: iconColor }} />
          </div>
        )}
        {tagline && (
          <p className="font-sans text-base font-semibold text-[#0d0b00]">
            {tagline}
          </p>
        )}
        <div
          className={`flex flex-col gap-2 sm:gap-4 ${
            isImageVariant ? "text-white" : "text-[#0d0b00]"
          }`}
        >
          <h3
            className={`font-serif ${
              isImageVariant
                ? "text-2xl sm:text-3xl md:text-[40px]"
                : "text-xl sm:text-2xl"
            } font-bold leading-[1.2] tracking-[0.4px]`}
          >
            {title}
          </h3>
          <p className="font-sans text-base sm:text-lg leading-[1.6]">
            {description}
          </p>
        </div>
        {action && (
          <div className="mt-auto pt-4">
            <button
              className={`flex items-center gap-2 ${
                isImageVariant ? "text-white" : "text-[#0d0b00]"
              } font-sans text-base sm:text-lg font-medium`}
            >
              {action}
              <ChevronRight style={{ fontSize: "1.25rem" }} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
