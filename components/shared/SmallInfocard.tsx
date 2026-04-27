import { ReactNode } from "react";
import Image from "next/image";
import LinkButton from "./LinkButton";
//created things the card needs
interface SmallInfocardProps {
  title: string;
  buttonText: string;
  link: string;
  children: ReactNode;
  iconSrc?: string;
  iconAlt?: string;
  className?: string;
}

export default function SmallInfocard({
  title,
  buttonText,
  link,
  children,
  className = "",
}: SmallInfocardProps) {
  return (
    <article
    // Base Styles
      className={[
        "overflow-hidden ",
        "border border-[var(--color-primary)]",
        "rounded-lg",
        "shadow-[var(--shadow-lg)]",
        "w-full sm:w-[330px]",                   // full width on mobile, fixed on sm+
        "h-[144px] sm:h-[289px]", 
        // "w-[300px]",
        // "h-[526px]",
        className,
        //pb-3 sm:pb-6
        //px-3 sm:px-6 pt-5 sm:pt-10 pb-3 sm:pb-12
      ].join(" ")}
    >


      <div className="bg-[var(--color-primary)] text-white  shadow-[var(--shadow-lg)] h-[56px] sm:h-[112px] flex items-center justify-center">


        <h3 className="text-[17px] sm:text-[34px] leading-[1] font-[var(--font-heading)] font-bold text-center">
          {title}
        </h3>
      </div>

      <div className="bg-[var(--color-gray-100)] px-4 sm:px-6 py-1 sm:py-3 flex-1 flex flex-col h-[88px] sm:h-[177px]">
        <p className="text-[11px] sm:text-[20px] leading-[1] font-[var(--font-body)] text-[var(--color-gray-900)] ">
          {children}
        </p>
          <div className="mt-auto pt-2 flex items-center justify-center">
            <LinkButton href={link} variant="homepageHeader" size="sm">
              {buttonText}
            </LinkButton>
        </div>

      </div>
    </article>
  );
}