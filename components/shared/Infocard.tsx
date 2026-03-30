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
        "overflow-hidden",
        "border border-[var(--color-primary)]",
        "shadow-[var(--shadow-lg)]",
        "w-[300px] h-[526px] flex flex-col",
        className,
      ].join(" ")}
    >

      {/* Header with icon and title */}
      <div className="bg-[var(--color-primary)] text-white px-6 pt-10 pb-12 text-center h-[300px]">
        <Image
          src={iconSrc}
          alt={iconAlt}
          width={130}
          height={130}
          className="mx-auto mb-8 object-contain"
          aria-hidden={iconAlt ? undefined : true}
        />
        <h3 className="text-4xl leading-[1.2] font-bold pb-6">
          {title}
        </h3>
      </div>

      {/* Body content */}
      <div className="bg-[var(--color-gray-100)] px-6 py-6 flex-1">
        <p className="text-base leading-[1.6] text-[var(--color-gray-900)]">
          {children}
        </p>
      </div>
    </article>
  );
}
