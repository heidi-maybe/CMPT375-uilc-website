import { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import type { StaticImageData } from "next/image";

/**
 * Unified card used across the site. Three visual modes:
 *  - imageSrc set     → photo (top), navy title bar, light body, optional button
 *  - iconSrc set      → navy block with icon + title, light body, optional button
 *  - neither set      → navy block with title only, light body, optional button
 *
 * Replaces the old PictureInfocard / SmallInfocard / Infocard components.
 */

interface InfocardProps {
  title: string;
  children: ReactNode;
  imageSrc?: string;
  imageAlt?: string;
  iconSrc?: StaticImageData | string;
  buttonText?: string;
  buttonHref?: string;
  buttonExternal?: boolean;
  buttonVariant?: "primary" | "secondary";
  className?: string;
}

const buttonStyles: Record<NonNullable<InfocardProps["buttonVariant"]>, string> = {
  primary:
    "bg-[var(--color-primary)] hover:bg-[var(--color-primary-light)] focus-visible:ring-[var(--color-primary)]",
  secondary:
    "bg-[var(--color-secondary)] hover:bg-[var(--color-secondary-dark)] focus-visible:ring-[var(--color-secondary)]",
};

export default function Infocard({
  title,
  children,
  imageSrc,
  imageAlt = "",
  iconSrc,
  buttonText,
  buttonHref,
  buttonExternal = false,
  buttonVariant = "primary",
  className = "",
}: InfocardProps) {
  const button = buttonText && buttonHref ? (
    buttonExternal ? (
      <a
        href={buttonHref}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center justify-center px-6 py-2.5 text-sm font-bold text-white rounded-[var(--radius-md)] shadow-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${buttonStyles[buttonVariant]}`}
      >
        {buttonText}
      </a>
    ) : (
      <Link
        href={buttonHref}
        className={`inline-flex items-center justify-center px-6 py-2.5 text-sm font-bold text-white rounded-[var(--radius-md)] shadow-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${buttonStyles[buttonVariant]}`}
      >
        {buttonText}
      </Link>
    )
  ) : null;

  return (
    <article
      className={`flex flex-col h-full rounded-[15px] overflow-hidden shadow-md bg-white border border-[var(--color-gray-200)] ${className}`}
    >
      {imageSrc ? (
        <>
          <div className="relative w-full aspect-[330/220] overflow-hidden">
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          </div>
          <div className="bg-[var(--color-primary-dark)] text-white px-4 py-4 sm:py-5 flex items-center justify-center text-center">
            <h3 className="text-xl sm:text-2xl font-bold leading-tight">{title}</h3>
          </div>
        </>
      ) : (
        <div className="bg-[var(--color-primary-dark)] text-white px-6 py-8 sm:py-10 flex flex-col items-center text-center gap-4">
          {iconSrc && (
            <Image
              src={iconSrc}
              alt=""
              aria-hidden="true"
              width={72}
              height={72}
              className="h-16 sm:h-20 w-auto"
            />
          )}
          <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold leading-tight">
            {title}
          </h3>
        </div>
      )}

      <div className="flex-1 flex flex-col bg-[var(--color-gray-50)] px-6 py-6 sm:py-8 gap-6 text-center">
        <p className="text-base sm:text-lg text-[var(--color-gray-800)] leading-relaxed flex-1">
          {children}
        </p>
        {button && <div className="flex justify-center">{button}</div>}
      </div>
    </article>
  );
}
