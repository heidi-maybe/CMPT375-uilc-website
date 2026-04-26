import { ReactNode } from "react";
import Image from "next/image";
//created things the card needs
interface PictureInfocardProps {
  title: string;
  link: string;
  linkText: string;
  children: ReactNode;
  iconSrc: string;
  iconAlt?: string;
  className?: string;
}

export default function PictureInfocard({
  title,
  link,
  linkText,
  children,
  iconSrc,
  iconAlt = "",
  className = "",
}: PictureInfocardProps) {
  return (
    <article
      // Base Styles
      className={[
        "overflow-hidden ",
        "border border-[var(--color-primary)]",
        "rounded-lg",
        "shadow-[var(--shadow-lg)]",
        "w-full sm:w-[330px]",   
        "h-[316px] sm:h-[633px]",
        // "w-[300px]",
        // "h-[526px]",
        className,
      ].join(" ")}
    >


      <div className="  shadow-[var(--shadow-lg)] h-[110px] sm:h-[220px]">

        <Image
          src={iconSrc}
          alt={iconAlt}
          width={330}
          height={220}
          //object-contain
          className=" w-full h-[110px] sm:w-[330px] sm:h-[220px]"
          aria-hidden={iconAlt ? undefined : true}
        />


      </div>
      <div className="bg-[var(--color-primary)] text-white flex items-center justify-center h-[65px] sm:h-[130px]">
        <h3 className="text-[17px] sm:text-[34px] leading-[1] font-[var(--font-heading)] font-bold pb-3 sm:pb-6 mx-6">
          {title}
        </h3>
      </div>

      <div className="bg-[var(--color-gray-100)] px-2 sm:px-4 py-1 sm:py-3 flex-1 h-[141px] sm:h-[283px] relative flex flex-col">
        <p className="text-[11px] sm:text-[20px] leading-[1] font-[var(--font-body)] text-[var(--color-gray-900)] ">
          {children}
        </p>
        <div className="absolute bottom-2 right-2">
          <a
            href={link}
            target="_blank"
            rel="noreferrer"
            className="text-[var(--color-primary)] text-[11px] sm:text-[20px] underline hover:text-blue-800 "
          >
            {linkText}
          </a>
        </div>
      </div>
    </article>
  );
}