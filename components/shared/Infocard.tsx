import { ReactNode } from "react";
import Image from "next/image";
//created things the card needs
/* -----THIS CARD DOES NOT RESIZE FOR MOBILE-----*/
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
    // Base Styles
      className={[
        "overflow-hidden ",
        "border border-[var(--color-primary)]",
        "rounded-lg",
        "shadow-[var(--shadow-lg)]",
        "w-[300px]",                   // full width on mobile, fixed on sm+
        "h-[500px]", 
        // "w-[300px]",
        // "h-[526px]",
        className,
      ].join(" ")}
    >


      <div className="bg-[var(--color-primary)] text-white px-6 pt-10 pb-12 text-center shadow-[var(--shadow-lg)] h-[300px]">

        <Image
          src={iconSrc}
          alt={iconAlt}
          width={136}
          height={136}
          className="mx-auto mb-8 object-contain  w-[136px] h-[136px]"
          aria-hidden={iconAlt ? undefined : true}
        />

        <h3 className="text-[34px] leading-[1] font-[var(--font-heading)] font-bold pb-6 text-center">
          {title}
        </h3>
      </div>

      <div className="bg-[var(--color-gray-100)] px-6 py-6 flex-1 h-[200px]">
        <p className="text-[20px] leading-[1] font-[var(--font-body)] text-[var(--color-gray-900)] ">
          {children}
        </p>
      </div>
    </article>
  );
}