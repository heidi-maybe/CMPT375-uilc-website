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
    // Base Styles
      className={[
        "overflow-hidden ",
        "border border-[var(--color-primary)]",
        "shadow-[var(--shadow-lg)]",
        "w-full sm:w-[300px]",                   // full width on mobile, fixed on sm+
        "h-[293px] sm:h-[556px]", 
        // "w-[300px]",
        // "h-[526px]",
        className,
      ].join(" ")}
    >

    
      <div className="bg-[var(--color-primary)] text-white px-3 sm:px-6 pt-5 sm:pt-10 pb-3 sm:pb-12 text-center shadow-gray-700/50 h-[150px] sm:h-[300px]">
        
        <Image
          src={iconSrc}
          alt={iconAlt}
          width={130}
          height={130}
          className="mx-auto mb-4 sm:mb-8 object-contain w-[65px] h-[65px] sm:w-[130px] sm:h-[130px]"
          aria-hidden={iconAlt ? undefined : true}
        />
        
        <h3 className="text-[18px] sm:text-[36px] leading-[1.2] font-[var(--font-heading)] font-bold pb-3 sm:pb-6 text-center">
          {title}
        </h3>
      </div>
      
      <div className="bg-[var(--color-gray-100)] px-4 sm:px-6 py-3 sm:py-6 flex-1 h-[143px] sm:h-[256px]">
        <p className="text-[11px] sm:text-[20px] line-height-[1.6] font-[var(--font-body)] text-[var(--color-gray-900)] ">
          {children}
        </p>
      </div>
    </article>
  );
}
