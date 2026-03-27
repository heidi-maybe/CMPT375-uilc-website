import { ReactNode, HTMLAttributes } from "react";

interface SectionProps extends HTMLAttributes<HTMLElement> {
   children: ReactNode;
   background?: "white" | "light" | "primary" | "dark";
}

export default function Section({
   children,
   className,
   background,
   id,
   ...props
}: SectionProps) {
   let bgClasses = "bg-white text-black";

   if (background === "light") {
       bgClasses = "bg-[var(--color-gray-50)] text-black";
   } else if (background === "primary") {
       bgClasses = "bg-[var(--color-primary)] text-white";
   } else if (background === "dark") {
       bgClasses = "bg-[var(--color-primary-dark)] text-white";
   }

   return (
       <section
           id={id}
           className={bgClasses + " py-16 " + (className || "")}
           {...props}
       >
           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
               {children}
           </div>
       </section>
   );
}
