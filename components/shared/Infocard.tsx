import { ReactNode } from "react";

interface InfocardProps {
    children: ReactNode;
    className?: string;
    picture?: string;
    variant?: "default" | "bordered";
}

const variantStyles = {
    default: "bg-[var(--color-primary)]",
    bordered: ""
}

export default function Infocard({
    children,
    className = "",
    variant = "bordered",
    picture = "/images/advocacyIcon.svg"
}: InfocardProps) {
    return (
        <div className={`border border-[var(--color-primary)] border-bottom-left-radius-[var(--radius-lg)] p-6  ${variantStyles[variant]} ${className}`}>
            <div className={`bg-[var(--color-primary)] `}>
                <br></br>
                <img src= {picture} alt="" width={80} height={80} className={`mx-auto mb-4`} aria-hidden="true"/> 
                <br></br>
            </div>
            <div className={`rounded-[var(--radius-lg)] bg-white text-center p-6 ${variantStyles[variant]} ${className}`}>
                {children}
            </div> 
        </div>
    )
}