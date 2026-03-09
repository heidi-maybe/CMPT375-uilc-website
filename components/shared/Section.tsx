import { ReactNode } from "react";

interface SectionProps
{
    children: ReactNode;
    className?: string;
    background?: "white" | "light" | "primary" | "dark";
    id?: string;
}

export default function Section(props : SectionProps)
    {
        let bgClasses = "bg-white text-black";

        if (props.background === "light")
        {
            bgClasses = "bg-[var(--color-gray-50)] text-black";
        }
        else if (props.background === "primary")
        {
            bgClasses = "bg-[var(--color-primary)] text-white";
        }
        else if (props.background === "dark")
        {
            bgClasses = "bg-[var(--color-primary-dark)] text-white";
        }

    return (
        <section
            id = {props.id}
            className = {bgClasses + " py-16 " + (props.className || "")}
        >
            <div className = "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {props.children}
            </div>
        </section>
    );
}