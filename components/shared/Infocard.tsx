import { ReactNode } from "react";
import Image from "next/image";

//created things the card needs
interface InfocardProps {
  title: string;
  children: ReactNode;
  iconSrc?: string;
  iconAlt?: string;
  className?: string;
}

export default function Infocard({
  title,
  children,
  iconSrc = "/images/advocacyIcon.svg",
  iconAlt = "",
  className = "",
}: InfocardProps) {
  return (
    <article
      className={[
        "overflow-hidden ",
        "border border-[var(--color-primary)]",
        "shadow-[var(--shadow-lg)]",
        "max-w-md",
        className,
      ].join(" ")}
    >

      {/* Header with icon and title */}
      <div className="bg-[var(--color-primary)] text-white px-6 pt-10 pb-12 text-center">
        {/* Image with alt text and size */}
        <Image
          src={iconSrc}
          alt={iconAlt}
          width={130}
          height={130}
          className="mx-auto mb-8"
          aria-hidden={iconAlt ? undefined : true}
        />
        {/* Title of the card */}
        <h3 className="text-5xl font-bold">{title}</h3>
      </div>

      {/* Body portion of the card */}
      <div className="bg-[var(--color-gray-100)] px-10 py-14">
        <p className="text-[25px] leading-[1.6] text-[var(--color-gray-900)]">
          {children}
        </p>
      </div>
    </article>
  );
}
