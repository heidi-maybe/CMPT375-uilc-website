import { ReactNode } from "react";
import Image from "next/image";

// interface InfocardProps {
//     children: ReactNode;
//     className?: string;
//     picture?: string;
//     variant?: "default" | "bordered";
// }

// const variantStyles = {
//     default: "bg-[var(--color-primary)]",
//     bordered: ""
// }

// export default function Infocard({
//     children,
//     className = "",
//     variant = "bordered",
//     picture = "/images/advocacyIcon.svg"
// }: InfocardProps) {
//     return (
//         <div className={` border border-[var(--color-primary)]   ${variantStyles[variant]} ${className}`}>
//             <div className={`bg-[var(--color-primary)] pt-4 pb-4`}>
//                 <br/>
//                 <img src= {picture} alt="" width={80} height={80} className={`mx-auto mb-4`} aria-hidden="true"/> 
//                 <br/>
//             </div>
//             <div className={` bg-white text-center p-6 ${variantStyles[variant]} ${className}`}>
//                 {children}
//             </div> 
//         </div>
//     )
// }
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
      <div className="bg-[var(--color-primary)] text-white px-6 pt-10 pb-12 text-center shadow-gray-700/50">
        <Image
          src={iconSrc}
          alt={iconAlt}
          width={130}
          height={130}
          className="mx-auto mb-8"
          aria-hidden={iconAlt ? undefined : true}
        />
        <h3 className="text-5xl font-[var(--font-heading)] font-bold">{title}</h3>
      </div>

      <div className="bg-[var(--color-gray-100)] px-10 py-14">
        <p className="text-[25px] line-height-[1.6] font-[var(--font-body)] text-[var(--color-gray-900)]">
          {children}
        </p>
      </div>
    </article>
  );
}